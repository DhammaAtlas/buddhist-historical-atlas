# Buddhist Historical Atlas (`@dhamma-atlas/historical-atlas`)

> **Status:** Active v0.1 Pilot (Public) · 12 evidence-tiered South Asian Buddhist sites

- **Live Atlas (Firebase Hosting):** https://dhamma-atlas-historical.web.app/
- **Live Atlas (GitHub Pages):** https://dhammaatlas.github.io/buddhist-historical-atlas/
- **Deep-link examples:** [`?place=uruvela`](https://dhamma-atlas-historical.web.app/?place=uruvela) · [`?place=kapilavatthu`](https://dhamma-atlas-historical.web.app/?place=kapilavatthu) · [`?place=anuradhapura&lang=si`](https://dhamma-atlas-historical.web.app/?place=anuradhapura&lang=si)

An evidence-first historical and geographic atlas mapping classical Buddhist places across **Majjhimadesa** and **Ancient Sri Lanka**, keeping early canonical attestations, commentarial/chronicle traditions, and archaeological status visibly separated.

## Pilot Gazetteer Coverage (v0.1)

| Region | Sites | Examples & Honest Boundaries |
| --- | ---: | --- |
| **Majjhimadesa** | 9 | Uruvelā (Bodh Gayā, linked to `ud1.1#s02`), Isipatana, Bārāṇasī (linked to `ja5`/`ja7`), Sāvatthī (`ja13`), Rājagaha, Lumbinī, Kapilavatthu *(archaeologically marked `debated`: Tilaurakot vs. Piprahwa)*, Vesālī, Kusinārā |
| **Ancient Sri Lanka** | 3 | Anurādhapura, Mihintale, Aluvihāra *(explicitly marked `not_in_early_canon`; Aluvihāra marked `traditional_identification`)* |

## Three-Layer Evidence Standard

Every record in [`data/places.json`](data/places.json) validates against [`schema/gazetteer.schema.json`](schema/gazetteer.schema.json) and separates:
1. **`canonical_attestation`** — `attested_in_canon` vs. `not_in_early_canon`, with verified links to Tipiṭaka Cosmos and Jātaka Cosmos where indexed.
2. **`traditional_chronicle`** — commentarial and Vaṃsa sources (Aṭṭhakathā, Dīpavaṃsa, Mahāvaṃsa).
3. **`archaeological_horizon`** — `archaeologically_attested`, `traditional_identification`, or `debated`, paired with explicit coordinate precision notes (`site_approximate` / `district_approximate`).

## Preview & Verify Locally (Zero Dependencies, Node 22+)

```sh
npm run build   # Regenerate data/manifest.json SHA-256 digests
npm run verify  # Fail-closed SHA-256 manifest check
npm test        # Validate schema, evidence separation, and honest uncertainty gates
node --check web/atlas.js
```

To open the interactive bilingual SVG map & gazetteer locally, serve the repository root and visit `/web/`:

```sh
python -m http.server 4173
# Open http://127.0.0.1:4173/web/
```
