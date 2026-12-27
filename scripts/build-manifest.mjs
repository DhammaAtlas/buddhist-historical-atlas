#!/usr/bin/env node
/**
 * Generates or verifies data/manifest.json with SHA-256 digests and exact counts
 * for data/places.json, data/routes.json, and schema/gazetteer.schema.json,
 * and keeps web/places.json and web/routes.json byte-identical to data/.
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
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const placesPath = path.join(ROOT, 'data/places.json');
  const routesPath = path.join(ROOT, 'data/routes.json');
  const schemaPath = path.join(ROOT, 'schema/gazetteer.schema.json');
  const manifestPath = path.join(ROOT, 'data/manifest.json');

  const placesBuf = fs.readFileSync(placesPath);
  const routesBuf = fs.readFileSync(routesPath);
  const schemaBuf = fs.readFileSync(schemaPath);
  const placesDoc = JSON.parse(placesBuf.toString('utf8'));
  const routesDoc = JSON.parse(routesBuf.toString('utf8'));

  const byRegion = {};
  const byCanon = {};
  const byArch = {};
  for (const p of placesDoc.places) {
    byRegion[p.region] = (byRegion[p.region] ?? 0) + 1;
    byCanon[p.canonical_attestation.status] = (byCanon[p.canonical_attestation.status] ?? 0) + 1;
    byArch[p.archaeological_horizon.status] = (byArch[p.archaeological_horizon.status] ?? 0) + 1;
  }

  const totalStops = (routesDoc.routes ?? []).reduce((n, r) => n + (r.stops?.length ?? 0), 0);

  const manifest = {
    schema_version: 1,
    package_version: pkg.version,
    counts: {
      total_places: placesDoc.places.length,
      total_routes: (routesDoc.routes ?? []).length,
      total_route_stops: totalStops,
      by_region: byRegion,
      by_canonical_status: byCanon,
      by_archaeological_status: byArch,
    },
    artifacts: {
      'data/places.json': {
        bytes: placesBuf.length,
        sha256: sha256(placesBuf),
      },
      'data/routes.json': {
        bytes: routesBuf.length,
        sha256: sha256(routesBuf),
      },
      'schema/gazetteer.schema.json': {
        bytes: schemaBuf.length,
        sha256: sha256(schemaBuf),
      },
    },
  };

  const nextText = JSON.stringify(manifest, null, 2) + '\n';
  const webPlacesPath = path.join(ROOT, 'web/places.json');
  const webRoutesPath = path.join(ROOT, 'web/routes.json');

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
    if (!fs.existsSync(webRoutesPath) || Buffer.compare(fs.readFileSync(webRoutesPath), routesBuf) !== 0) {
      throw new Error('web/routes.json is out of sync with data/routes.json; run "npm run build".');
    }
    console.log(
      `Verified manifest v${pkg.version}: ${placesDoc.places.length} sites, ${totalStops} transmission stops (SHA-256 exact match).`
    );
    return;
  }

  fs.writeFileSync(manifestPath, nextText, 'utf8');
  fs.writeFileSync(webPlacesPath, placesBuf);
  fs.writeFileSync(webRoutesPath, routesBuf);
  console.log(
    `Built data/manifest.json v${pkg.version} and synced web/places.json + web/routes.json (${placesDoc.places.length} sites, ${totalStops} stops).`
  );
}

main();
