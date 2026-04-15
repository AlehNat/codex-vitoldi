# Codex epistolaris Vitoldi Magni Ducis Lithuaniae (1376-1430)

## Translation Project

Parallel English and Russian translations of the *Codex epistolaris Vitoldi*, originally compiled and edited by **Dr. Antoni Prochaska** (Cracow, 1882).

Published as volume VI of *Monumenta medii aevi historica res gestas Poloniae illustrantia* by the Academy of Sciences in Cracow.

## Source scan

**Polona (Polish National Digital Library):**
https://polona.pl/item-view/2c22525d-275c-4d32-b51d-4151ae972652?page=2

## Structure

Each page of the scan gets a single Markdown file in `pages/`:

```
pages/
  page-NNN.md     # scan page number (3-digit, zero-padded)
```

Each file contains:
1. Link to the scan page on Polona
2. Original text (Latin / Middle High German / Polish regests)
3. English translation
4. Russian translation

## Mail Metadata Source Of Truth

Each entry section (`## I`, `## II`, etc.) now includes a strict JSON block in
the markdown that should be treated as editable source of truth for mapping:

```mailmeta
{
  "entry_id": "VII",
  "source": {
    "place": { "pl": "Wilnie", "en": "Vilnius", "ru": "Вильне" },
    "actor": "Jagiełło"
  },
  "destination": {
    "place": { "pl": null, "en": null, "ru": null },
    "actor": "w. mistrz zakonu"
  },
  "date": {
    "text": "6 stycznia [1383]",
    "iso": "1383-01-06",
    "start": null,
    "end": null
  },
  "confidence": {
    "source_place": "high",
    "source_actor": "medium",
    "destination_place": "none",
    "destination_actor": "low",
    "date": "medium"
  },
  "notes": {
    "source_place_unknown": false,
    "generated": true,
    "review_needed": true
  }
}
```

Rules:
- Keep valid JSON (double quotes, no trailing commas).
- Keep one `mailmeta` block per entry section.
- Keep `source.place` and `destination.place` as multilingual objects with keys `pl`, `en`, `ru`.
- Manual corrections are expected (`generated: true` + `review_needed: true`).

## Local scan download

Use the helper script to download images locally from Polona:

```bash
python3 translations/codex-vitoldi/download_scans.py --page 78
```

This writes `page-XXX.jpg` files into `translations/codex-vitoldi/scans/`
(for example `page-078.jpg`).
By default, `--page N` follows Polona's page UI indexing for this item
(`source-page-offset +5` under the hood).

Useful variants:

```bash
python3 translations/codex-vitoldi/download_scans.py --all
python3 translations/codex-vitoldi/download_scans.py --page 78 --write-manifest
python3 translations/codex-vitoldi/download_scans.py --page 67 --filename-offset -5  # optional remap
python3 translations/codex-vitoldi/download_scans.py --all --force
python3 translations/codex-vitoldi/download_scans.py --page 68 --source-page-offset 0  # raw tile index
```

## Languages in the original

| Language | Usage |
|---|---|
| Latin | Preface, editorial apparatus, many letters |
| Middle High German | Most Teutonic Order correspondence |
| Polish | Regests (summaries) of each letter, some letters |
| Ruthenian / Old Church Slavonic | Occasional letters |

## Key references

- **Original archive:** Geheimes Staatsarchiv Preussischer Kulturbesitz (GStA PK), Berlin-Dahlem, Ordensbriefarchiv (OBA)
- **Regesta:** Joachim & Hubatsch, *Regesta historico-diplomatica Ordinis S. Mariae Theutonicorum 1198-1525*, Pars 1, Vol. 1 (Gottingen, 1948)
- **Vytautas itinerary:** S. Polechow, *Itinerarium wielkiego ksiecia litewskiego Witolda* (Rocznik Lituanistyczny, 2019)

## Publishing

- Run preflight checks: `python3 translations/codex-vitoldi/validate_publish_ready.py`
- Open local preview at: `http://localhost:8000/translations/codex-vitoldi/`
- Follow full deployment guide in `translations/codex-vitoldi/PUBLISHING.md`
