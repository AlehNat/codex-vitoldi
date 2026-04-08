# Olelkovich Estate Cluster

## Purpose

This note describes the **Olelkovich** family not only as holders of individual places, but as rulers of a coherent territorial unit.

For the project, that territorial unit is the most important way to model them.

## Core territorial unit

The strongest current interpretation is:

- the durable estate base of the family was the **Slutsk-Kapyl principality**
- the family’s Belarus heartland should be modeled as a **territorial cluster**, not only as separate place rows

This is the core cluster:

- **Slutsk**
- **Kapyl**

## Why this matters

The Olelkovich layer is different from many later magnate-family layers.

It is not just:

- a set of private estates

It is more like:

- a **dynastic principality**
- a **family-ruled territorial unit**
- an earlier political and hereditary base that later passed into magnate hands

That means the project should eventually support both:

1. **place-level rows**
2. **territorial family clusters**

## Working family-cluster timeline

| From | To | Cluster | Type | Family / ruler | Confidence | Basis |
| --- | --- | --- | --- | --- | --- | --- |
| 1395 | 1612 | Slutsk-Kapyl principality | dynastic territorial cluster | Olelkovich family | High | Kapyl and Slutsk histories both support a long Olelkovich phase across the principality. |
| 1592 | 1612 | Slutsk core phase | reunified cluster center | Sofia Olelkovich | High | Slutsk was reunited under Sofia before the final transfer. |
| 1612 | later | post-dynastic transfer | inheritance into magnate layer | Radziwiłł family | High | After Sofia Olelkovich's death, the cluster passed into the Radziwiłł sphere. |

## Internal structure

The current project can safely treat:

- **Kapyl** as the earlier principal center
- **Slutsk** as the main later center

This matches the common naming:

- **Olelkovich-Slutsk**
- **Slutsk-Kapyl principality**

## Modeling recommendation

For the app and dataset, add a new conceptual layer:

- `estate_cluster`

Use it not only for uncertain forest/economic zones like Naliboki, but also for clear dynastic territorial units like:

- **Slutsk-Kapyl principality**

Suggested fields:

- `cluster_id`
- `cluster_name`
- `type`
- `core_places`
- `start_year`
- `end_year`
- `family`
- `successor_family`
- `notes`

## Suggested cluster record

```json
{
  "cluster_id": "slutsk-kapyl-principality",
  "cluster_name": "Slutsk-Kapyl principality",
  "type": "dynastic_territorial_cluster",
  "core_places": ["slutsk", "kapyl"],
  "start_year": 1395,
  "end_year": 1612,
  "family": "Olelkovich family",
  "successor_family": "Radziwill family",
  "notes": "Core Belarus estate base of the Olelkovich-Slutsk line."
}
```

## Practical use in the app

This can later power:

- a family-cluster overlay
- a “show territorial base” mode
- dynastic transfer events
- cluster-to-cluster comparisons across families

## Sources behind this interpretation

- [olelkovich-belarus.md](/Users/anatseuski/work/hobby/history/map/docs/olelkovich-belarus.md)
- Spadchyna Belarus, Kapyl  
  https://spadchyna.info/ru/belarus/miensk-region/kapyl-district/kapyl/
- Spadchyna Belarus, Slutsk  
  https://spadchyna.info/ru/belarus/miensk-region/slucak-district/slucak/
- Wikipedia, "Olelkovich"  
  https://en.wikipedia.org/wiki/Olelkovich
- Russian Wikipedia, "Олельковичи-Слуцкие"  
  https://ru.wikipedia.org/wiki/%D0%9E%D0%BB%D0%B5%D0%BB%D1%8C%D0%BA%D0%BE%D0%B2%D0%B8%D1%87%D0%B8-%D0%A1%D0%BB%D1%83%D1%86%D0%BA%D0%B8%D0%B5
