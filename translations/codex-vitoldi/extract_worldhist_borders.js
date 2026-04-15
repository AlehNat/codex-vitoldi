#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const BASE_URL = 'https://worldhist.org';
const DEFAULT_BBOX = {
  minLon: -10,
  maxLon: 50,
  minLat: 35,
  maxLat: 62,
};

function rgbToHex(rgb) {
  if (!Array.isArray(rgb) || rgb.length !== 3) return '#888888';
  return '#' + rgb.map((n) => Number(n).toString(16).padStart(2, '0')).join('');
}

function normalizeFeature(featureLike) {
  if (!featureLike) return null;
  if (featureLike.type === 'Feature' && featureLike.geometry) {
    return {
      type: 'Feature',
      properties: featureLike.properties || {},
      geometry: featureLike.geometry,
    };
  }
  if (featureLike.type && featureLike.coordinates) {
    return {
      type: 'Feature',
      properties: {},
      geometry: featureLike,
    };
  }
  return null;
}

function intersectsBBox(bounds, bbox) {
  if (!Array.isArray(bounds) || bounds.length !== 4) return false;
  const [minLon, maxLon, minLat, maxLat] = bounds;
  if (maxLat < bbox.minLat || minLat > bbox.maxLat) return false;

  // Some worldhist bounds cross the antimeridian and are encoded as 179..20.
  // Treat them as two longitude intervals.
  const intervals = minLon <= maxLon
    ? [[minLon, maxLon]]
    : [[minLon, 180], [-180, maxLon]];

  return intervals.some(([left, right]) => !(right < bbox.minLon || left > bbox.maxLon));
}

function getLastYear(years, target) {
  const sorted = years.map(Number).sort((a, b) => b - a);
  return sorted.find((year) => year <= target) ?? null;
}

function parseMailmetaYears(pagesDir) {
  const years = new Set();
  const files = fs.readdirSync(pagesDir).filter((name) => /^page-\d+\.md$/.test(name));
  const blockRegex = /```mailmeta\s*\n([\s\S]*?)\n```/g;

  for (const fileName of files) {
    const raw = fs.readFileSync(path.join(pagesDir, fileName), 'utf8');
    for (const match of raw.matchAll(blockRegex)) {
      try {
        const meta = JSON.parse(match[1]);
        const date = meta?.date || {};
        for (const key of ['iso', 'start', 'end']) {
          const value = date[key];
          if (typeof value === 'string' && /^\d{4}/.test(value)) {
            years.add(Number(value.slice(0, 4)));
            break;
          }
        }
      } catch (_) {
        // Keep extraction resilient to malformed blocks.
      }
    }
  }

  return Array.from(years).sort((a, b) => a - b);
}

async function fetchText(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return response.text();
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return response.json();
}

async function loadWorldHistModules() {
  const homepage = await fetchText(`${BASE_URL}/`);
  const mainMatch = homepage.match(/src="(main\.[^"]+\.js)"/);
  if (!mainMatch) throw new Error('Could not find worldhist main bundle URL');

  const bundleUrl = `${BASE_URL}/${mainMatch[1]}`;
  const code = await fetchText(bundleUrl);
  let captured = null;
  const sandbox = {
    console,
    window: {
      webpackJsonp: {
        push(args) {
          captured = args;
        },
      },
    },
  };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { timeout: 5000 });

  if (!captured || !captured[1]) throw new Error('Could not capture webpack modules from worldhist bundle');
  const modules = captured[1];

  function execModule(id) {
    const module = { exports: {} };
    const stubT = { d() {}, r() {}, n() {}, o() {} };
    modules[id](module, module.exports, stubT);
    return module.exports;
  }

  return {
    bundleUrl,
    brdsChunks: execModule('r3Z9'),
    brdsPacks: execModule('sYvx'),
    boundsByMod: execModule('yLfw'),
    legend: execModule('KYmt'),
    infoAnt: execModule('sJKL'),
    labelsEn: execModule('W+mn'),
    modernYears: execModule('luNn'),
  };
}

function buildRelevantMods(modernYears, boundsByMod, targetYears, bbox) {
  const relevant = [];
  for (const [modStr, yearsObj] of Object.entries(modernYears)) {
    const bounds = boundsByMod[modStr];
    if (!intersectsBBox(bounds, bbox)) continue;
    const snapshotYears = Object.keys(yearsObj).map(Number);
    if (!targetYears.some((targetYear) => getLastYear(snapshotYears, targetYear) !== null)) continue;
    relevant.push(Number(modStr));
  }
  return relevant.sort((a, b) => a - b);
}

function createChunkLookup(brdsChunks) {
  const chunkLookup = new Map();
  for (const chunkGroup of brdsChunks) {
    for (const chunk of chunkGroup.chunks || []) {
      for (const borderId of chunk.brds || []) {
        chunkLookup.set(`${chunkGroup.id}:${borderId}`, `${chunkGroup.id}_${chunk.num}_brds.json`);
      }
    }
  }
  return chunkLookup;
}

async function main() {
  const repoRoot = path.resolve(__dirname);
  const pagesDir = path.join(repoRoot, 'pages');
  const dataDir = path.join(repoRoot, 'data');
  const outputPath = path.join(dataDir, 'borders.json');
  const targetYears = parseMailmetaYears(pagesDir);
  if (!targetYears.length) throw new Error('No years found in mailmeta blocks');

  const meta = await loadWorldHistModules();
  const infoById = new Map(meta.infoAnt.map((entry) => [Number(entry.id), entry]));
  const colorById = new Map(meta.legend.map((entry) => [Number(entry.id), rgbToHex(entry.color)]));
  const chunkLookup = createChunkLookup(meta.brdsChunks);
  const relevantMods = buildRelevantMods(meta.modernYears, meta.boundsByMod, targetYears, DEFAULT_BBOX);

  const assetCache = new Map();

  async function getAssetPayload(fileName) {
    const actualFileName = meta.brdsPacks[fileName] || fileName;
    if (!assetCache.has(actualFileName)) {
      assetCache.set(actualFileName, fetchJson(`${BASE_URL}/assets/brds/${actualFileName}`));
    }
    return assetCache.get(actualFileName);
  }

  async function getBorderEntry(mod, borderId) {
    const fileName = chunkLookup.get(`${mod}:${borderId}`) || `${mod}_brds.json`;
    const payload = await getAssetPayload(fileName);
    const entries = Array.isArray(payload) ? payload : payload[fileName];
    if (!Array.isArray(entries)) return null;
    return entries.find((entry) => Number(entry.b) === Number(borderId)) || null;
  }

  const yearsOut = {};

  for (const targetYear of targetYears) {
    const entitiesById = new Map();

    for (const mod of relevantMods) {
      const yearsObj = meta.modernYears[String(mod)];
      if (!yearsObj) continue;
      const snapshotYear = getLastYear(Object.keys(yearsObj).map(Number), targetYear);
      if (snapshotYear === null) continue;
      const snapshot = yearsObj[String(snapshotYear)];
      if (!snapshot) continue;

      for (const [entityIdStr, borderIds] of Object.entries(snapshot)) {
        const entityId = Number(entityIdStr);
        if (!entitiesById.has(entityId)) {
          const info = infoById.get(entityId);
          const label = info ? (meta.labelsEn[info.label] || info.label) : `Entity ${entityId}`;
          entitiesById.set(entityId, {
            id: entityId,
            label,
            color: colorById.get(entityId) || '#888888',
            borderRefs: [],
            borderIds: new Set(),
          });
        }
        const entity = entitiesById.get(entityId);
        for (const borderId of borderIds) {
          const refKey = `${mod}:${borderId}`;
          if (entity.borderIds.has(refKey)) continue;
          entity.borderIds.add(refKey);
          entity.borderRefs.push({ mod, borderId: Number(borderId) });
        }
      }
    }

    const entities = [];
    for (const entity of entitiesById.values()) {
      const features = [];
      const borderIdsOut = [];
      for (const ref of entity.borderRefs) {
        const borderEntry = await getBorderEntry(ref.mod, ref.borderId);
        if (!borderEntry?.json?.features) continue;
        borderIdsOut.push(ref.borderId);
        for (const featureLike of borderEntry.json.features) {
          const feature = normalizeFeature(featureLike);
          if (feature) features.push(feature);
        }
      }

      if (!features.length) continue;
      entities.push({
        id: entity.id,
        label: entity.label,
        color: entity.color,
        borderIds: borderIdsOut,
        geojson: {
          type: 'FeatureCollection',
          features,
        },
      });
    }

    entities.sort((a, b) => a.label.localeCompare(b.label));
    yearsOut[String(targetYear)] = { entities };
  }

  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(
    outputPath,
    JSON.stringify(
      {
        years: yearsOut,
        source: 'worldhist.org',
        bundle: meta.bundleUrl,
        mods: relevantMods,
        bbox: DEFAULT_BBOX,
        extracted: new Date().toISOString(),
      },
      null,
      2
    ) + '\n'
  );

  console.log(`Wrote ${outputPath}`);
  console.log(`Years: ${targetYears.join(', ')}`);
  console.log(`Mods: ${relevantMods.join(', ')}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
