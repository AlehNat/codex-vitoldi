# Historical Ownership Map of Belarus

## Interactive map of territorial and estate ownership over time

---

# 1. Project idea

Build an **interactive historical map of Belarus (or a selected region / village)** that allows users to explore:

* **who controlled a territory politically**
* **who owned it locally**
* **how ownership changed over time**
* **which noble families / individuals were involved**
* **how inheritance, conquest, annexation, and confiscation shaped the land**

The user can move a **timeline slider** (for example from year **1000 → present**) and see:

* borders change
* sovereign states change
* estates / family lands change
* ownership transfer from one family or person to another

The goal is to combine:

* **education**
* **historical exploration**
* **visual storytelling**
* **genealogy**
* **interactive entertainment**

---

# 2. Core product vision

The product should answer questions like:

* **Who owned this village in 1680?**
* **When did this place become part of the Russian Empire?**
* **Which branch of the Radziwiłł family controlled Nesvizh?**
* **How did this estate pass from one person to another?**
* **What lands belonged to a specific noble family over time?**
* **What changed after partitions, wars, or Soviet nationalization?**

This is not just a “history map”.

It is closer to:

> **Google Maps + Timeline + Genealogy + Historical Ownership Graph**

---

# 3. Why this is interesting

There are historical maps showing:

* empires
* wars
* country borders

But there are **very few products** showing:

* **local estate ownership**
* **village-level historical control**
* **family-level / person-level ownership transitions**
* **dynamic inheritance and land transfer**

This creates a unique niche.

---

# 4. Product scope layers

The concept naturally has **multiple data layers**.

## Layer A — Political / sovereign control

Examples:

* Grand Duchy of Lithuania
* Polish–Lithuanian Commonwealth
* Russian Empire
* Second Polish Republic
* USSR
* Belarus

Questions answered:

* **Who ruled this territory politically?**

---

## Layer B — Estate / local ownership

Examples:

* Radziwiłł family
* Sapieha family
* Church / monastery
* Crown lands
* Russian state
* Soviet state

Questions answered:

* **Who controlled / owned the land locally?**

---

## Layer C — Individual owner / genealogy

Examples:

* Mikołaj Krzysztof Radziwiłł
* specific heirs / ordynats / branches
* inheritance chains

Questions answered:

* **Which exact person owned this place and why did it pass to the next one?**

---

# 5. Long-term product vision

In the long run, the product can evolve into:

* **historical exploration tool**
* **genealogy / family history tool**
* **educational map platform**
* **interactive documentary / storytelling engine**
* **tourism / heritage exploration product**
* **API / data product for historical and genealogy applications**

---

# 6. Key challenge

## The main challenge is NOT the map.

The main challenge is:

> **building a trustworthy historical ownership dataset**

The technical side is feasible.

The hard part is that historical ownership data is fragmented across:

* Wikipedia / overview sources
* local history books
* historical maps
* genealogy sources
* noble family archives
* state archives
* museum / heritage pages
* scanned documents

There is **no clean ready-made dataset** for:

> “Village X → owner Y → years Z”

So the project requires building a **historical evidence pipeline**.

---

# 7. Core data model idea

The product should not store “facts only”.

It should store:

> **claims with sources and confidence**

Example:

```json
{
  "place": "Nesvizh",
  "start_year": 1533,
  "end_year": 1939,
  "owner": "Radziwiłł family",
  "ownership_type": "estate_owner",
  "confidence": "high",
  "source": "UNESCO / historical reference"
}
```

This is important because historical data is often:

* approximate
* incomplete
* disputed
* fuzzy at exact year / exact boundary level

---

# 8. Recommended data entities

## 8.1 Place

Represents:

* country
* region
* town
* village
* estate
* castle
* manor
* parish / district

Example fields:

* `place_id`
* `name_current`
* `name_variants`
* `type`
* `lat/lon`
* `geometry`
* `current_region`

---

## 8.2 Owner

Represents:

* person
* noble family
* branch
* church / monastery
* crown
* state

Example fields:

* `owner_id`
* `name`
* `type`
* `birth_year` / `death_year` (if person)
* `family_id`
* `branch`
* `titles`

---

## 8.3 Ownership Event

Represents:

* ownership period
* political control period
* inheritance transition
* confiscation / annexation / nationalization

Example fields:

* `place_id`
* `owner_id`
* `relationship_type`
* `start_year`
* `end_year`
* `acquisition_mode`
* `confidence`
* `source`
* `notes`

---

## 8.4 Relationships / Genealogy

Represents:

* father / son
* marriage
* inheritance
* branch split
* succession

Example fields:

* `from_owner_id`
* `to_owner_id`
* `relation`
* `year`
* `place_id` (optional)
* `source`

---

# 9. Important modeling rule

The project must **separate different types of “ownership”**.

Because these are not the same thing:

* **political sovereignty**
* **estate ownership**
* **family control**
* **administrative control**
* **religious control**
* **lease / tenancy**
* **state ownership after confiscation**

Without this separation, the data will quickly become confusing.

---

# 10. Recommended source strategy

The project should use a **source stack**, not rely on one source.

## Tier 1 — Overview sources

Used for fast high-level timeline creation:

* Wikipedia
* UNESCO
* museum / heritage pages
* local history websites

Useful for:

* famous places
* major ownership transitions
* sovereign changes

---

## Tier 2 — Structured enrichment

Used for deeper ownership details:

* genealogical resources
* family studies
* biographies
* historical articles / books
* archive catalogs

Useful for:

* exact family / branch / person
* inheritance chains
* more precise dates

---

## Tier 3 — High-confidence verification

Used for strongest evidence:

* state archives
* family archives
* estate records
* legal documents
* inventories / wills / privileges / charters

Useful for:

* exact ownership validation
* difficult transitions
* disputed cases

---

# 11. Pilot strategy (recommended)

## DO NOT start with “all Belarus for 1000 years”.

That scope is too broad and likely to fail.

## Recommended pilot:

Start with **one historically rich place**.

Best candidate:

* **Nesvizh / Niasviž / Nieśwież**

Why:

* famous and historically important
* strong noble family association
* many sovereignty transitions
* likely to have enough public data
* ideal for testing both family-level and person-level ownership

---

# 12. MVP goal

The MVP should prove only one thing:

> **Can we build a believable ownership timeline for one place using public and semi-public sources?**

If yes → the project is viable.

---

# 13. Suggested MVP features

## MVP v1

* single place (for example Nesvizh)
* map view
* timeline slider
* political control changes
* family ownership changes
* ownership event cards
* source references
* confidence level per event

---

## MVP v2

* several locations
* multiple noble families
* branch-level ownership
* inheritance reasons
* family tree sidebar
* “show all lands of this family” mode

---

## MVP v3

* village-level expansion
* genealogy graph
* uncertainty visualization
* archive-backed evidence explorer
* AI-assisted extraction pipeline
* user-generated historical suggestions / corrections

---

# 14. Success criteria for pilot

The pilot should be considered successful if it can produce a table like this:

| From | To   | Place   | Political Control              | Family / Local Owner  | Individual Owner | Confidence | Source |
| ---- | ---- | ------- | ------------------------------ | --------------------- | ---------------- | ---------- | ------ |
| 1446 | 1569 | Nesvizh | Grand Duchy of Lithuania       | Unknown / local noble | Unknown          | Low        | Source |
| 1569 | 1795 | Nesvizh | Polish–Lithuanian Commonwealth | Radziwiłł family      | Partial          | High       | Source |
| 1795 | 1917 | Nesvizh | Russian Empire                 | Radziwiłł family      | Partial          | Medium     | Source |
| 1918 | 1939 | Nesvizh | Poland                         | Radziwiłł estate      | Partial          | Medium     | Source |
| 1939 | 1991 | Nesvizh | USSR                           | Soviet state          | N/A              | High       | Source |

If this can be built credibly, the concept is worth continuing.

---

# 15. Risks

## Data risks

* incomplete records
* contradictory sources
* fuzzy dates
* lack of machine-readable structure
* village-level detail may be much harder than city / estate level

## Product risks

* too broad scope
* overpromising “exact ownership”
* trying to model too much too early

## Research risks

* archive work may become time-consuming
* multilingual sources (Polish / Belarusian / Russian / Lithuanian / Latin)
* family genealogy may become very deep very fast

---

# 16. Key product principle

The product should be framed as:

> **Historical ownership / control over time**

—not as:

> **Legally exact cadastral ownership of every parcel**

This is critical.

The first framing is realistic and valuable.

The second framing is almost impossible at scale without deep archival reconstruction.

---

# 17. Why this could become special

What makes the idea strong is the combination of:

* map
* time
* family power
* inheritance
* political change
* local identity

This is emotionally engaging because people naturally want to ask:

* “Who lived here before?”
* “Whose land was this?”
* “How did this place become what it is?”
* “Which families shaped this region?”

That is what can make the project educational **and** addictive.

---

# 18. Recommended next step

## Immediate next task:

Build a **source-backed ownership evidence table** for one pilot place (recommended: **Nesvizh**).

Goal:

* test whether public data is strong enough
* identify missing fields
* evaluate confidence
* understand whether person-level ownership is realistic

This will provide a practical **go / no-go** signal for the project.

---

# 19. Summary

## Short version:

This project is feasible **if approached as a historical data platform first and a map second**.

The technical side is manageable.

The real value — and moat — is in building a structured, source-backed graph of:

* places
* owners
* families
* sovereignty
* transitions
* genealogy

If validated on one strong pilot location, this can become a very compelling niche product with educational, historical, and genealogical value.
