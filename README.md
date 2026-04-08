# Radziwill Branch Map PoC

Static dependency-free prototype for the `Nesvizh-Kletsk-Olyka` branch dataset.

## Run

Serve the folder with any static file server, for example:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Current scope

- schematic map with point markers
- year slider
- role and confidence filters
- details panel with source links
- active-claims table driven by `data/nesvizh-kletsk-olyka-claims.csv`

## Intentional limits

- no real geographic projection yet
- no genealogy view yet
- no polygons yet
- no backend yet
