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
