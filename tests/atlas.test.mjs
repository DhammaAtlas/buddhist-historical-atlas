import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const ASCII_ID = /^[a-z0-9_]+$/;
const SINHALA_SCRIPT = /[\u0d80-\u0dff]/u;

test('manifest SHA-256 digests and counts match data/places.json and schema', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/manifest.json'), 'utf8'));
  const placesBuf = fs.readFileSync(path.join(ROOT, 'data/places.json'));
  const schemaBuf = fs.readFileSync(path.join(ROOT, 'schema/gazetteer.schema.json'));

  const placesSha = crypto.createHash('sha256').update(placesBuf).digest('hex');
  const schemaSha = crypto.createHash('sha256').update(schemaBuf).digest('hex');

  assert.equal(placesSha, manifest.artifacts['data/places.json'].sha256);
  assert.equal(schemaSha, manifest.artifacts['schema/gazetteer.schema.json'].sha256);

  const placesDoc = JSON.parse(placesBuf.toString('utf8'));
  assert.equal(placesDoc.places.length, manifest.counts.total_places);
  assert.equal(placesDoc.places.length, 12);
});

test('every pilot place maintains strict 3-layer evidence separation and valid South Asian coordinates', () => {
  const { places } = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/places.json'), 'utf8'));
  const seen = new Set();

  for (const p of places) {
    assert.match(p.id, ASCII_ID, `Invalid ID: ${p.id}`);
    assert.equal(seen.has(p.id), false, `Duplicate ID: ${p.id}`);
    seen.add(p.id);

    assert.match(p.names.pi, SINHALA_SCRIPT, `Pāli name must use Sinhala script: ${p.id}`);
    assert.match(p.names.si, SINHALA_SCRIPT, `Sinhala name must use Sinhala script: ${p.id}`);
    assert.ok(p.names.en.length > 0 && p.names.pi_latn.length > 0);

    assert.ok(p.coordinates.lat >= 5 && p.coordinates.lat <= 36, `Latitude out of South Asia bounds: ${p.id}`);
    assert.ok(p.coordinates.lon >= 68 && p.coordinates.lon <= 92, `Longitude out of South Asia bounds: ${p.id}`);
    assert.ok(['site_approximate', 'district_approximate'].includes(p.coordinates.precision));

    assert.ok(['attested_in_canon', 'not_in_early_canon'].includes(p.canonical_attestation.status));
    assert.ok(p.traditional_chronicle.sources.length >= 1);
    assert.ok(
      ['archaeologically_attested', 'traditional_identification', 'debated'].includes(
        p.archaeological_horizon.status
      )
    );
  }
});

test('uncertainty and post-canonical boundaries are disclosed honestly', () => {
  const { places } = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/places.json'), 'utf8'));
  const byId = new Map(places.map((p) => [p.id, p]));

  assert.equal(byId.get('kapilavatthu').archaeological_horizon.status, 'debated');
  assert.equal(byId.get('aluvihara').archaeological_horizon.status, 'traditional_identification');
  for (const lankaId of ['anuradhapura', 'mihintale', 'aluvihara']) {
    assert.equal(byId.get(lankaId).canonical_attestation.status, 'not_in_early_canon');
  }
});
