const PLACE_COORDS = {
  nesvizh: { lat: 53.2167, lon: 26.6667, source: "latitude.to / UNESCO area reference" },
  kletsk: { lat: 53.0635, lon: 26.6321, source: "geodatos.net" },
  olyka: { lat: 50.7186, lon: 25.8125, source: "latlong.info" },
  kapyl: { lat: 53.1516, lon: 27.0913, source: "latitudelongitude.org" },
  mir: { lat: 53.4544, lon: 26.467, source: "latlong.info" },
  "biala-podlaska": { lat: 52.03238, lon: 23.11652, source: "geodatos.net" },
  kopys: { lat: 54.3244, lon: 30.2917, source: "latitude.to" },
  gomel: { lat: 52.4345, lon: 30.9754, source: "geodatos.net" },
  karelichy: { lat: 53.5647, lon: 26.1377, source: "geodatos.net" },
  kosava: { lat: 52.7583, lon: 25.1554, source: "latlong.info" },
  logoysk: { lat: 54.205445, lon: 27.844682, source: "spadchyna.info" },
  valozhyn: { lat: 54.0892, lon: 26.5266, source: "geodatos.net" },
  svislach: { lat: 53.0359, lon: 24.0985, source: "geodatos.net" },
  pleshchenitsy: { lat: 54.4235, lon: 27.8301, source: "latlong.info" },
  shklow: { lat: 54.2131, lon: 30.2877, source: "latlong.info" },
  slutsk: { lat: 53.01522, lon: 27.54159, source: "geodatos.net" },
  pokolyubichi: { lat: 52.503891, lon: 31.035227, source: "spadchyna.info" },
  stolbtsy: { lat: 53.478448, lon: 26.730999, source: "spadchyna.info" },
  naliboki: { lat: 53.7578, lon: 26.4718, source: "latitude.to" },
  radziwillimonty: { lat: 53.0092, lon: 26.6772, source: "ruwiki / Krasnaya Zvezda" },
  orsha: { lat: 54.5081, lon: 30.4172, source: "wikipedia" },
  baran: { lat: 54.4728, lon: 30.3236, source: "wikipedia" },
  smolyany: { lat: 54.5953, lon: 30.0486, source: "wikipedia" },
  dubrovna: { lat: 54.5628, lon: 30.6903, source: "wikipedia" },
  kochanava: { lat: 54.4083, lon: 29.8333, source: "wikipedia" },
  krapivno: { lat: 54.5275, lon: 30.5317, source: "wikipedia" },
};

const roleLabels = {
  core_seat: "Core seat",
  adjacent_holding: "Adjacent holding",
  estate: "Estate",
  estate_cluster: "Estate cluster",
  branch_presence: "Presence lead",
  expansion_place: "Expansion place",
  pre_branch_context: "Pre-branch context",
  magnate_seat: "Magnate seat",
  regional_centre: "Regional centre",
  castle_seat: "Castle seat",
  historical_site: "Historical site",
  industrial_centre: "Industrial centre",
  minor_settlement: "Minor settlement",
  confiscated: "Confiscated",
  battlefield: "Battlefield",
  administrative_unit: "Administrative unit",
  religious_presence: "Religious presence",
};

const confidenceClass = {
  high: "confidence-high",
  medium: "confidence-medium",
  low: "confidence-low",
};

const familyColors = {
  "Olelkovich family": "#b14f4f",
  "Sofia Olelkovich": "#b14f4f",
  "Radziwill family": "#7f2f1d",
  "Radziwiłł family": "#7f2f1d",
  "Radziwill family / Niasvizh ordination": "#7f2f1d",
  "Kleck fee tail / Radziwill family": "#7f2f1d",
  "Kleck fee tail under the later Radziwill line": "#7f2f1d",
  "merged Kleck-Nesvizh ordination / Radziwill family": "#7f2f1d",
  "Mikołaj Radziwiłł the Black / Radziwill family": "#7f2f1d",
  "M. K. Radziwiłł": "#7f2f1d",
  "Czartoryski family": "#1f5f8b",
  "Chodkiewicz family": "#6b4aa1",
  "Sapieha family": "#2c7a4b",
  "Sieniawski family": "#b36a1d",
  "Slushka family": "#8f4a78",
  "Dengehoff family": "#6f7d2f",
  "Ostrogski family": "#9a3f5d",
  "Russian imperial treasury": "#5a6572",
  "Russian imperial state": "#5a6572",
  "Bona Sforza": "#8a6f3b",
  "owner after annexation not yet normalized": "#8f8a82",
  "ownership disputed: Radziwiłł or Slushka": "#8f8a82",
  "Sanguszko family (Kowelski line)": "#d4782f",
  "Hlebowicz family": "#3a7ca5",
  "Bielski princes": "#7a6b8a",
  "Prince Grigory Potemkin": "#5a6572",
  "Russian Imperial treasury": "#5a6572",
  "Orsha town (Magdeburg rights)": "#5a6572",
  "Grand Duchy (royal town)": "#5a6572",
};

const elements = {
  allYears: document.getElementById("all-years"),
  claimCount: document.getElementById("claim-count"),
  year: document.getElementById("year"),
  yearValue: document.getElementById("year-value"),
  visiblePlaces: document.getElementById("visible-places"),
  visibleClaims: document.getElementById("visible-claims"),
  legend: document.getElementById("legend"),
  familyFilterOptions: document.getElementById("family-filter-options"),
  familySummary: document.getElementById("family-summary"),
  tableBody: document.getElementById("claims-table-body"),
  detailsEmpty: document.getElementById("details-empty"),
  detailsContent: document.getElementById("details-content"),
  detailsTitle: document.getElementById("details-title"),
  detailsSubtitle: document.getElementById("details-subtitle"),
  detailsRole: document.getElementById("details-role"),
  detailsConfidence: document.getElementById("details-confidence"),
  detailsPeriod: document.getElementById("details-period"),
  detailsPolitical: document.getElementById("details-political"),
  detailsOwner: document.getElementById("details-owner"),
  detailsIndividual: document.getElementById("details-individual"),
  detailsAcquisition: document.getElementById("details-acquisition"),
  detailsSource: document.getElementById("details-source"),
  detailsNotes: document.getElementById("details-notes"),
  detailsTimeline: document.getElementById("details-timeline"),
  factsBox: document.getElementById("facts-box"),
  factsList: document.getElementById("facts-list"),
};

const state = {
  claims: [],
  facts: [],
  selectedYear: 1650,
  selectedPlaceKey: null,
  selectedClaim: null,
  map: null,
  markers: new Map(),
  hasAutoFramed: false,
};

function init() {
  const csv = document.getElementById("claims-data").textContent.trim();
  state.claims = parseCsv(csv);
  elements.claimCount.textContent = `${state.claims.length} claims`;

  const factsCsv = document.getElementById("facts-data")?.textContent?.trim();
  if (factsCsv) state.facts = parseCsv(factsCsv);

  buildFamilyFilters();
  initMap();
  bindControls();
  render();
}

function bindControls() {
  elements.year.addEventListener("input", (event) => {
    if (elements.allYears.checked) return;
    state.selectedYear = Number(event.target.value);
    render();
  });

  elements.allYears.addEventListener("change", () => {
    elements.year.classList.toggle("year-inactive", elements.allYears.checked);
    render();
  });

  // apply initial state
  elements.year.classList.toggle("year-inactive", elements.allYears.checked);

  elements.familyFilterOptions.addEventListener("change", () => {
    render();
  });
}

function parseCsv(text) {
  const [headerLine, ...lines] = text.trim().split("\n");
  const headers = splitCsvLine(headerLine);
  return lines
    .filter(Boolean)
    .map((line) => {
      const values = splitCsvLine(line);
      const row = Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""]));
      row.from_year = Number(row.from_year);
      row.to_year = Number(row.to_year);
      return row;
    });
}

function splitCsvLine(line) {
  const values = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    const next = line[i + 1];

    if (char === '"' && inQuotes && next === '"') {
      current += '"';
      i += 1;
      continue;
    }

    if (char === '"') {
      inQuotes = !inQuotes;
      continue;
    }

    if (char === "," && !inQuotes) {
      values.push(current);
      current = "";
      continue;
    }

    current += char;
  }

  values.push(current);
  return values;
}

function getSelectedRoleValues() {
  return [...document.querySelectorAll('#role-filters input[type="checkbox"]')]
    .filter((input) => input.checked)
    .map((input) => input.value);
}

function getSelectedConfidenceValues() {
  return [...document.querySelectorAll('#confidence-filters input[type="checkbox"]')]
    .filter((input) => input.checked)
    .map((input) => input.value);
}

function getSelectedFamilies() {
  return new Set(
    [...elements.familyFilterOptions.querySelectorAll('input[type="checkbox"]')]
      .filter((input) => input.checked)
      .map((input) => input.value),
  );
}

function getVisibleClaims() {
  const selectedRoles = new Set(getSelectedRoleValues());
  const selectedConfidence = new Set(getSelectedConfidenceValues());
  const selectedFamilies = getSelectedFamilies();

  const allYears = elements.allYears.checked;

  const result = state.claims.filter((claim) => {
    const inYear = allYears || (claim.from_year <= state.selectedYear && state.selectedYear <= claim.to_year);
    const family = normalizeLegendOwner(claim.owner_entity);
    return (
      inYear &&
      selectedRoles.has(claim.branch_role) &&
      selectedConfidence.has(claim.confidence) &&
      selectedFamilies.has(family)
    );
  });

  return result;
}

function render() {
  elements.yearValue.textContent = state.selectedYear;
  const visibleClaims = getVisibleClaims();
  const uniquePlaces = [...new Set(visibleClaims.map((claim) => claim.place_key))];

  if (!uniquePlaces.includes(state.selectedPlaceKey)) {
    state.selectedPlaceKey = uniquePlaces[0] ?? null;
  }

  elements.visiblePlaces.textContent = String(uniquePlaces.length);
  elements.visibleClaims.textContent = String(visibleClaims.length);

  renderMap(visibleClaims, uniquePlaces);
  renderLegend(visibleClaims);
  renderFamilySummary(visibleClaims);
  renderTable(visibleClaims);
  renderDetails(visibleClaims);
}

function initMap() {
  state.map = L.map("map", {
    zoomControl: false,
    scrollWheelZoom: true,
    minZoom: 5,
    maxZoom: 8,
  }).setView([53.21, 26.65], 8);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(state.map);

  window.setTimeout(() => state.map.invalidateSize(), 0);
}

function renderMap(claims, uniquePlaces) {
  state.markers.forEach((marker) => marker.remove());
  state.markers.clear();

  const bounds = [];

  uniquePlaces.forEach((placeKey) => {
    const claim = pickBestClaimForPlace(claims, placeKey);
    const place = PLACE_COORDS[placeKey];

    if (!place || !claim) {
      return;
    }

    const marker = L.circleMarker([place.lat, place.lon], {
      radius: placeKey === state.selectedPlaceKey ? 11 : 9,
      fillColor: getOwnerColor(claim.owner_entity),
      fillOpacity: 0.9,
      color: "#fff7ec",
      weight: placeKey === state.selectedPlaceKey ? 4 : 3,
    }).addTo(state.map);

    marker.bindPopup(`
      <div class="map-popup">
        <h3>${normalizePlaceName(claim.place_name)}</h3>
        <p>${roleLabels[claim.branch_role] ?? claim.branch_role}</p>
        <p>${claim.from_year}-${claim.to_year}</p>
      </div>
    `);

    marker.on("click", () => {
      state.selectedPlaceKey = placeKey;
      state.selectedClaim = null;
      render();
    });

    marker.bindTooltip(normalizePlaceName(claim.place_name), {
      direction: "top",
      offset: [0, -8],
      opacity: 0.94,
    });

    state.markers.set(placeKey, marker);
    bounds.push([place.lat, place.lon]);
  });

  if (!state.hasAutoFramed) {
    if (bounds.length > 1) {
      state.map.fitBounds(bounds, { padding: [42, 42], maxZoom: 7 });
    } else if (bounds.length === 1) {
      state.map.setView(bounds[0], 6);
    } else {
      state.map.setView([53.21, 26.65], 6);
    }
    state.hasAutoFramed = true;
  }
}

function renderLegend(claims) {
  const owners = [...new Set(claims.map((claim) => normalizeLegendOwner(claim.owner_entity)))];
  elements.legend.innerHTML = "";

  owners
    .sort((a, b) => a.localeCompare(b))
    .forEach((owner) => {
      const item = document.createElement("span");
      const color = getOwnerColor(owner);
      item.innerHTML = `<i class="dot" style="background:${color}"></i>${owner}`;
      elements.legend.appendChild(item);
    });
}

function renderFamilySummary(claims) {
  const grouped = new Map();

  claims.forEach((claim) => {
    const family = normalizeLegendOwner(claim.owner_entity);
    const entry = grouped.get(family) ?? { claims: 0, places: new Set() };
    entry.claims += 1;
    entry.places.add(claim.place_key);
    grouped.set(family, entry);
  });

  elements.familySummary.innerHTML = "";

  [...grouped.entries()]
    .sort((a, b) => b[1].places.size - a[1].places.size || a[0].localeCompare(b[0]))
    .forEach(([family, stats]) => {
      const item = document.createElement("div");
      item.className = "family-summary-item";
      item.innerHTML = `
        <i class="dot" style="background:${getOwnerColor(family)}"></i>
        <div>
          <div class="family-summary-name">${family}</div>
          <div class="family-summary-meta">${stats.places.size} places • ${stats.claims} active claims</div>
        </div>
        <div class="family-summary-count">${stats.places.size}</div>
      `;
      elements.familySummary.appendChild(item);
    });
}

function renderTable(claims) {
  const sortedClaims = [...claims].sort((a, b) => {
    if (a.place_name === b.place_name) {
      return a.from_year - b.from_year;
    }
    return a.place_name.localeCompare(b.place_name);
  });

  elements.tableBody.innerHTML = "";

  sortedClaims.forEach((claim) => {
    const row = document.createElement("tr");
    if (claim.place_key === state.selectedPlaceKey) {
      row.classList.add("active");
    }
    row.innerHTML = `
      <td>${normalizePlaceName(claim.place_name)}</td>
      <td>${roleLabels[claim.branch_role] ?? claim.branch_role}</td>
      <td>${claim.from_year}-${claim.to_year}</td>
      <td>${claim.political_control}</td>
      <td>${claim.owner_entity}</td>
      <td><span class="confidence-pill ${confidenceClass[claim.confidence]}">${claim.confidence}</span></td>
    `;
    row.addEventListener("click", () => {
      state.selectedPlaceKey = claim.place_key;
      state.selectedClaim = null;
      render();
    });
    elements.tableBody.appendChild(row);
  });
}

function renderDetails(claims) {
  const claim = state.selectedPlaceKey ? pickBestClaimForPlace(claims, state.selectedPlaceKey) : null;

  if (!claim) {
    elements.detailsEmpty.classList.remove("hidden");
    elements.detailsContent.classList.add("hidden");
    elements.detailsTitle.textContent = "No matching place";
    elements.detailsSubtitle.textContent = "Adjust the year or filters to reveal active claims.";
    return;
  }

  // reset selected claim when switching places
  if (state.selectedClaim && state.selectedClaim.place_key !== claim.place_key) {
    state.selectedClaim = null;
  }

  elements.detailsEmpty.classList.add("hidden");
  elements.detailsContent.classList.remove("hidden");

  elements.detailsTitle.textContent = normalizePlaceName(claim.place_name);
  elements.detailsSubtitle.textContent = `${claim.present_country} | ${claim.place_type.replaceAll("_", " ")}`;
  renderPlaceTimeline(claim.place_key);
  renderFacts(claim.place_key);

  // show pinned claim if user clicked a card, otherwise show best claim
  renderDetailsForClaim(state.selectedClaim ?? claim);
}

function renderDetailsForClaim(claim) {
  elements.detailsRole.textContent = roleLabels[claim.branch_role] ?? claim.branch_role;
  elements.detailsConfidence.textContent = `${claim.confidence} confidence`;
  elements.detailsConfidence.className = "";
  elements.detailsConfidence.classList.add(confidenceClass[claim.confidence]);
  elements.detailsPeriod.textContent = `${claim.from_year}-${claim.to_year}`;
  elements.detailsPolitical.textContent = claim.political_control;
  elements.detailsOwner.textContent = claim.owner_entity;
  elements.detailsIndividual.textContent = cleanDisplay(claim.individual_owner);
  elements.detailsAcquisition.textContent = cleanDisplay(claim.acquisition_mode);
  elements.detailsSource.textContent = claim.source_label;
  elements.detailsSource.href = claim.source_url;
  elements.detailsNotes.textContent = claim.notes;
}

function pickBestClaimForPlace(claims, placeKey) {
  const matches = claims.filter((claim) => claim.place_key === placeKey);
  const weight = { high: 3, medium: 2, low: 1 };
  return matches.sort((a, b) => weight[b.confidence] - weight[a.confidence] || a.from_year - b.from_year)[0] ?? null;
}

function normalizePlaceName(name) {
  return name.split("/")[0].trim();
}

function cleanDisplay(value) {
  return value.replaceAll("_", " ");
}

function getConfidenceColor(confidence) {
  if (confidence === "high") return "#8d3d1e";
  if (confidence === "medium") return "#bc7d2f";
  return "#4c7188";
}

function getOwnerColor(ownerEntity) {
  return familyColors[ownerEntity] ?? inferOwnerColor(ownerEntity);
}

function inferOwnerColor(ownerEntity) {
  const value = ownerEntity.toLowerCase();
  if (value.includes("radziwi")) return "#7f2f1d";
  if (value.includes("czartory")) return "#1f5f8b";
  if (value.includes("chodk")) return "#6b4aa1";
  if (value.includes("sapieha")) return "#2c7a4b";
  if (value.includes("sienia")) return "#b36a1d";
  if (value.includes("slush")) return "#8f4a78";
  if (value.includes("denge")) return "#6f7d2f";
  if (value.includes("ostrog")) return "#9a3f5d";
  if (value.includes("sanguszko")) return "#d4782f";
  if (value.includes("hlebowicz") || value.includes("glebowicz")) return "#3a7ca5";
  if (value.includes("bielski")) return "#7a6b8a";
  if (value.includes("potemkin")) return "#5a6572";
  if (value.includes("tyszkiewicz")) return "#6b8f3a";
  if (value.includes("state") || value.includes("treasury") || value.includes("empire") || value.includes("grand duchy") || value.includes("magdeburg") || value.includes("royal")) return "#5a6572";
  if (value.includes("unknown") || value.includes("disputed")) return "#8f8a82";
  return "#8f8a82";
}

function normalizeLegendOwner(ownerEntity) {
  const value = ownerEntity.toLowerCase();
  if (value.includes("olelkov")) return "Olelkovich";
  if (value.includes("sofia olel")) return "Olelkovich";
  if (value.includes("radziwi")) return "Radziwill";
  if (value.includes("czartory")) return "Czartoryski";
  if (value.includes("chodk")) return "Chodkiewicz";
  if (value.includes("sapieha")) return "Sapieha";
  if (value.includes("sienia")) return "Sieniawski";
  if (value.includes("slush")) return "Slushka";
  if (value.includes("denge")) return "Dengehoff";
  if (value.includes("ostrog")) return "Ostrogski";
  if (value.includes("sanguszko")) return "Sanguszko";
  if (value.includes("hlebowicz") || value.includes("glebowicz")) return "Hlebowicz";
  if (value.includes("bielski")) return "Bielski";
  if (value.includes("potemkin")) return "Potemkin";
  if (value.includes("tyszkiewicz")) return "Tyszkiewicz";
  if (value.includes("state") || value.includes("treasury") || value.includes("empire") || value.includes("grand duchy") || value.includes("magdeburg") || value.includes("royal")) return "State / treasury";
  if (value.includes("unknown") || value.includes("disputed")) return "Unknown / disputed";
  return ownerEntity;
}

function buildFamilyFilters() {
  const families = [...new Set(state.claims.map((claim) => normalizeLegendOwner(claim.owner_entity)))].sort((a, b) =>
    a.localeCompare(b),
  );
  elements.familyFilterOptions.innerHTML = "";

  families.forEach((family) => {
    const label = document.createElement("label");
    label.innerHTML = `
      <input type="checkbox" value="${family}" checked />
      <i class="dot" style="background:${getOwnerColor(family)}"></i>
      <span>${family}</span>
    `;
    elements.familyFilterOptions.appendChild(label);
  });
}

function renderPlaceTimeline(placeKey) {
  const claims = state.claims
    .filter((claim) => claim.place_key === placeKey)
    .sort((a, b) => a.from_year - b.from_year || a.to_year - b.to_year);

  elements.detailsTimeline.innerHTML = "";

  claims.forEach((claim) => {
    const item = document.createElement("div");
    item.className = "timeline-item";
    if (claim.from_year <= state.selectedYear && state.selectedYear <= claim.to_year) {
      item.classList.add("active");
    }

    item.innerHTML = `
      <div class="timeline-item-header">
        <span class="timeline-period">${claim.from_year}-${claim.to_year}</span>
        <span class="timeline-owner" style="color:${getOwnerColor(claim.owner_entity)}">${normalizeLegendOwner(
          claim.owner_entity,
        )}</span>
      </div>
      <div class="timeline-meta">${claim.political_control}</div>
      <div class="timeline-meta">${roleLabels[claim.branch_role] ?? claim.branch_role}</div>
    `;

    item.addEventListener("click", () => {
      state.selectedClaim = claim;
      renderDetailsForClaim(claim);
      // highlight selected card
      elements.detailsTimeline.querySelectorAll(".timeline-item").forEach((el) => el.classList.remove("selected-claim"));
      item.classList.add("selected-claim");
    });

    elements.detailsTimeline.appendChild(item);
  });
}

const factCategoryLabels = {
  architecture: "Architecture",
  document: "Document",
  archaeology: "Archaeology",
  battle: "Battle",
  cultural: "Cultural",
  industrial: "Industrial",
};

function renderFacts(placeKey) {
  if (!elements.factsBox) return;
  const facts = state.facts.filter((f) => f.place_key === placeKey);

  if (facts.length === 0) {
    elements.factsBox.classList.add("hidden");
    return;
  }

  elements.factsBox.classList.remove("hidden");
  elements.factsList.innerHTML = "";

  facts.forEach((fact) => {
    const card = document.createElement("div");
    card.className = "fact-card";
    const sourceHtml = fact.source_url
      ? `<a class="fact-source" href="${fact.source_url}" target="_blank" rel="noreferrer">${fact.source_label}</a>`
      : `<span class="fact-source">${fact.source_label}</span>`;
    card.innerHTML = `
      <div class="fact-card-header">
        <span class="fact-category fact-category-${fact.category}">${factCategoryLabels[fact.category] ?? fact.category}</span>
        <span class="fact-year">${fact.year_approx}</span>
      </div>
      <div class="fact-title">${fact.title}</div>
      <div class="fact-desc">${fact.description}</div>
      ${sourceHtml}
    `;
    elements.factsList.appendChild(card);
  });
}

init();
