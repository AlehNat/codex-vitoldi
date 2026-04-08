# Nesvizh-Kletsk-Olyka Branch Dataset Note

## Scope

This note turns the current research into a small branch-focused dataset.

Included:

- branch-defining seats
- nearby estates or clusters that can be tied to the branch with at least some public evidence
- low-confidence leads when they are useful for next-pass research

Excluded for now:

- places tied mainly to other Radziwill branches
- every subordinate village or manor inside each estate
- claims that currently rely only on reputation without any usable citation

The machine-friendly table is here:

- [data/nesvizh-kletsk-olyka-claims.csv](/Users/anatseuski/work/hobby/history/map/data/nesvizh-kletsk-olyka-claims.csv)

## Inclusion rule

A place is currently included if at least one of these is true:

1. It is named as part of the branch structure itself.
2. It is a principal seat or ordination center.
3. A source ties it operationally to the branch through estate, manor, or managed territory.

## Current branch picture

### High-confidence core

- **Niasvizh / Nesvizh**
  - best-supported seat
  - enough public evidence for a credible multi-period timeline
- **Olyka**
  - clearly tied to the same surviving branch
  - strong public heritage evidence

### Improved branch core

- **Kletsk / Kleck / Klietsk**
  - no longer just a branch-title placeholder
  - now supported by a working timeline based on scholarly and archival evidence
  - see [docs/kletsk-pass.md](/Users/anatseuski/work/hobby/history/map/docs/kletsk-pass.md)

### Low-confidence branch orbit

- **Kapyl / Kopyl**
  - strong nearby candidate
  - public history ties it to the Radziwiłłs from `1612`
  - now supported by a better local-heritage source through `1832`
  - likely adjacent holding rather than one of the branch-defining seats
- **Mir**
  - good nearby candidate
  - public history ties the town and surrounding estates to the Radziwiłłs from `1568/1569` to `1813`
  - likely part of the Nesvizh-side orbit rather than a defining seat of the narrowed branch
- **Radziwillimonty**
  - useful Kletsk-district estate lead
- **Naliboki**
  - promising candidate for a managed forest-and-estate cluster under the Niasvizh side of the branch

## What the dataset already proves

- We can model the branch with a mix of:
  - `branch_seat`
  - `branch_place`
  - `estate`
  - `estate_cluster`
- We can already separate:
  - branch identity
  - political control
  - family ownership
  - weaker evidence of presence or patronage

That is enough to start building a real claims graph instead of a single narrative timeline.

## What is still unresolved

### Kletsk is improved, but not finished

We now have enough evidence to treat Kletsk as a real branch seat:

- transfer to Mikołaj Radziwiłł the Black in `1558`
- Kleck fee tail founded in `1586`
- named ordynats from archival metadata

What is still missing is a cleaner synthesis for the late merged period and a reconstructed list of subordinate estates inside the Kleck ordination.

### The branch needs person-level normalization

Even for Nesvizh and Olyka, the exact sequence of individuals is still incomplete.

### Estate clusters are still leads, not finished facts

Kapyl, Mir, Naliboki, and Radziwillimonty are useful because they show how the branch may expand beyond principal seats, but they still need a stronger evidence pass before they should be treated as production-grade entries.

## Recommended next step

The dataset is ready for a second-pass research loop with this order:

1. **Kletsk ordynat list**
   Normalize the named Kleck ordynats into a dedicated person-level table.
2. **Nesvizh**
   Normalize the ordinats into named individuals and dated transitions.
3. **Olyka**
   Reconstruct the local owner sequence and clarify the Russian-imperial period.
4. **Kapyl, Mir, and Naliboki**
   Confirm whether Kapyl and Mir belong in the branch as durable adjacent holdings and whether Naliboki should be modeled as a branch holding, a managed forest economy, or both.

## Practical assessment

This branch is viable as a pilot dataset.

Why:

- it already has two strong seats
- the branch structure is explicitly named in a source
- there are enough weaker leads around it to test how branch expansion would work

The difficult part is not finding famous places.

The difficult part is turning branch identity into a precise territorial graph with dates, acquisition modes, and confidence rules.

## Sources used in this pass

- National Historical and Cultural Museum-Reserve "Niasvizh", History of the Radziwills' family  
  https://niasvizh.by/en/history/istoriya_roda_radzivillov/
- National Historical and Cultural Museum-Reserve "Niasvizh", History of the town  
  https://niasvizh.by/en/history/town/
- National Historical and Cultural Museum-Reserve "Niasvizh", Niasvizh castle  
  https://niasvizh.by/en/history/dvortsovyy_kompleks/
- UNESCO World Heritage Centre, "Architectural, Residential and Cultural Complex of the Radziwill Family at Nesvizh"  
  https://whc.unesco.org/en/list/1196/
- Volyn Heritage, "Olyka"  
  https://www.volynspadok.org.ua/en/location/olyka/
- Pozdnyakov, *Kletsk X-XVIII vv.* dissertation abstract  
  https://cheloveknauka.com/kletsk-x-xviii-vv-istoriya-materialnoy-kultury-belorusskogo-feodalnogo-goroda
- Spadchyna Belarus, Kletsk page  
  https://spadchyna.info/ru/belarus/miensk-region/klecak-district/klecak/
- Polish State Archives, Radziwill family documents metadata  
  https://www.szukajwarchiwach.gov.pl/en/seria?_Seria_delta=100&_Seria_id_serii=587750&_Seria_nameofjsp=jednostki&_Seria_resetCur=false&p_p_id=Seria&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal
- Echa Polesia, Kleck nad Łanią  
  https://polesie.org/13656/kleck-nad-lania-miasto-starozytne/
- Spadchyna Belarus, Kapyl page  
  https://spadchyna.info/ru/belarus/miensk-region/kapyl-district/kapyl/
- History of Mir Castle  
  https://pages.uoregon.edu/rkimble/Mirweb/MirCastleHistory.html
- Encyclopedia.com, "Kletsk"  
  https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/kletsk
- my-places.by, "Kletsk. The ruins of the Farny Catholic Church"  
  https://my-places.by/en/places/kleck-ruiny-farnogo-kostela
- my-places.by, "Radziwill Manor in Radziwillimonty"  
  https://my-places.by/en/places/krasnoj-zvezdoj-radzivillimonty-usadba-radzivillov
- Naliboki Forest local-history article  
  https://www.nalibokiforest.info/post/naliboki-forest-in-16th-18th-centuries-when-the-terrain-was-owned-radzivils-and-khraptoviches

## Reliability notes

- `high` and `medium` rows rely mostly on museum, UNESCO, archival metadata, or clearly attributable heritage sources.
- `low` rows are retained as research leads, not as final truth.
- The dataset is intentionally conservative about exact dates where the sources stay summary-level.
