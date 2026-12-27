#!/usr/bin/env node
/**
 * Generates or verifies data/manifest.json with SHA-256 digests and exact counts
 * for data/places.json and schema/gazetteer.schema.json.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CHECK_ONLY = process.argv.includes('--check');

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function main() {
  const placesPath = path.join(ROOT, 'data/places.json');
  const schemaPath = path.join(ROOT, 'schema/gazetteer.schema.json');
  const manifestPath = path.join(ROOT, 'data/manifest.json');

  const placesBuf = fs.readFileSync(placesPath);
  const schemaBuf = fs.readFileSync(schemaPath);
  const placesDoc = JSON.parse(placesBuf.toString('utf8'));

  const byRegion = {};
  const byCanon = {};
  const byArch = {};
  for (const p of placesDoc.places) {
    byRegion[p.region] = (byRegion[p.region] ?? 0) + 1;
    byCanon[p.canonical_attestation.status] = (byCanon[p.canonical_attestation.status] ?? 0) + 1;
    byArch[p.archaeological_horizon.status] = (byArch[p.archaeological_horizon.status] ?? 0) + 1;
  }

  const manifest = {
    schema_version: 1,
    package_version: '0.1.0',
    counts: {
      total_places: placesDoc.places.length,
      by_region: byRegion,
      by_canonical_status: byCanon,
      by_archaeological_status: byArch,
    },
    artifacts: {
      'data/places.json': {
        bytes: placesBuf.length,
        sha256: sha256(placesBuf),
      },
      'schema/gazetteer.schema.json': {
        bytes: schemaBuf.length,
        sha256: sha256(schemaBuf),
      },
    },
  };

  const nextText = JSON.stringify(manifest, null, 2) + '\n';
  const webPlacesPath = path.join(ROOT, 'web/places.json');
  if (CHECK_ONLY) {
    if (!fs.existsSync(manifestPath)) {
      throw new Error('Missing data/manifest.json; run "npm run build".');
    }
    const current = fs.readFileSync(manifestPath, 'utf8');
    if (current !== nextText) {
      throw new Error('data/manifest.json is out of sync; run "npm run build".');
    }
    if (!fs.existsSync(webPlacesPath) || Buffer.compare(fs.readFileSync(webPlacesPath), placesBuf) !== 0) {
      throw new Error('web/places.json is out of sync with data/places.json; run "npm run build".');
    }
    console.log(`Verified manifest: ${placesDoc.places.length} pilot sites (SHA-256 exact match).`);
    return;
  }

  fs.writeFileSync(manifestPath, nextText, 'utf8');
  fs.writeFileSync(webPlacesPath, placesBuf);
  console.log(`Built data/manifest.json and synced web/places.json (${placesDoc.places.length} pilot sites).`);
}

main();
