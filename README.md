# Buddhist Historical Atlas (`@dhamma-atlas/historical-atlas`)

> **Status:** Active v0.3 (Public, Offline-Ready PWA) · 30 evidence-tiered South & Southeast Asian Theravāda sites + 9-stop Buddhist Councils & Tipiṭaka Transmission overlay

- **Live Atlas (Firebase Hosting):** https://dhamma-atlas-historical.web.app/
- **Live Atlas (GitHub Pages):** https://dhammaatlas.github.io/buddhist-historical-atlas/
- **Deep-link examples:** [`?place=uruvela`](https://dhamma-atlas-historical.web.app/?place=uruvela) · [`?place=kapilavatthu`](https://dhamma-atlas-historical.web.app/?place=kapilavatthu) · [`?layer=councils`](https://dhamma-atlas-historical.web.app/?layer=councils) · [`?place=anuradhapura&lang=si`](https://dhamma-atlas-historical.web.app/?place=anuradhapura&lang=si)

An evidence-first historical and geographic atlas mapping classical Buddhist places across **Majjhimadesa**, **Gandhāra & Northwest**, and **Ancient Sri Lanka**, keeping early canonical attestations, commentarial/chronicle traditions, and archaeological status visibly separated.

## Gazetteer Coverage (v0.3 · 30 Sites)

| Region | Sites | Examples & Honest Boundaries |
| --- | ---: | --- |
| **Majjhimadesa** | 15 | Uruvelā (`ud1.1#s02`), Gayāsīsa *(traditional identification)*, Isipatana, Bārāṇasī (`ja5`/`ja7`), Kosambī, Sāketa, Sāvatthī (`ja13`), Rājagaha, Pāṭaliputta, Sāñcī *(not in early canon)*, Lumbinī, Kapilavatthu *(debated: Tilaurakot vs. Piprahwa)*, Mithilā *(debated: Janakpur vs. Balirajgarh)*, Vesālī, Kusinārā |
| **Gandhāra & Northwest** | 1 | Takkasilā (Taxila, Vinaya Mahāvagga VIII & Jātaka learning hub) |
| **Ancient Sri Lanka** | 8 | Anurādhapura, Mihintale, Aluvihāra *(traditional identification)*, Dambulla, Polonnaruwa, Mahiyaṅgaṇa, Kalyāṇī, Tissamahārāma *(all marked `not_in_early_canon`)* |
| **Southeast Asia** | 6 | Bagan, Mandalay *(5th Council, 1871)*, Yangon *(6th Council, 1954–56)*, Sukhothai, Chiang Mai, Ayutthaya *(all marked `not_in_early_canon`)* |

## Councils & Tipiṭaka Transmission Overlay (`data/routes.json`)

Toggleable 9-step Theravāda textual transmission overlay (`?layer=councils`):
1. **Rājagaha** (1st Council) → 2. **Vesālī** (2nd Council) → 3. **Pāṭaliputta** (3rd Council) → 4. **Sāñcī / Vedisagiri** → 5. **Mihintale / Anurādhapura** → 6. **Aluvihāra** (palm-leaf writing down) → 7. **Polonnaruwa** (12th c. CE Saṅgha unification & Ṭīkā synthesis) → 8. **Mandalay** (5th Council, 729 marble stelae, 1871) → 9. **Yangon** (6th Council / Chaṭṭha Saṅgāyana, 1954–56). Displayed with an explicit historical-synthesis disclaimer.

## Three-Layer Evidence Standard

Every record in [`data/places.json`](data/places.json) validates against [`schema/gazetteer.schema.json`](schema/gazetteer.schema.json) and separates:
1. **`canonical_attestation`** — `attested_in_canon` vs. `not_in_early_canon`, with verified links to Tipiṭaka Cosmos and Jātaka Cosmos where indexed.
2. **`traditional_chronicle`** — commentarial and Vaṃsa sources (Aṭṭhakathā, Dīpavaṃsa, Mahāvaṃsa, Cūḷavaṃsa).
3. **`archaeological_horizon`** — `archaeologically_attested`, `traditional_identification`, or `debated`, paired with explicit coordinate precision notes (`site_approximate` / `district_approximate`).

## Build, Verify & Test Locally (Zero Dependencies, Node 22+)

```sh
npm run build   # Regenerate data/manifest.json SHA-256 digests and sync web/*.json
npm run verify  # Fail-closed SHA-256 manifest + sync check
npm test        # Validate all 24 sites, 7 route stops, PWA assets, and honest uncertainty gates
node --check web/atlas.js
```
