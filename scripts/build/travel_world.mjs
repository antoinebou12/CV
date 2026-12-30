// Make hugo/static/labs/travels/world.json: country shapes for the travel globe.
// Source: Natural Earth 1:50m (public domain), as packaged by world-atlas.
//   npm i --no-save world-atlas topojson-client topojson-simplify   (in any scratch folder)
//   node scripts/build/travel_world.mjs <that folder>/node_modules
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const modules = resolve(process.argv[2] ?? 'node_modules');
const need = createRequire(join(modules, 'index.js'));
const { presimplify, simplify } = need('topojson-simplify');
const { quantize } = need('topojson-client');

const SMALLEST = 0.0006; // square degrees: smaller wiggles are dropped
const topology = JSON.parse(readFileSync(join(modules, 'world-atlas/countries-50m.json'), 'utf8'));
const small = quantize(simplify(presimplify({ ...topology, objects: { countries: topology.objects.countries } }), SMALLEST), 2e4);

// A ring that shrank to fewer than four points has no area left to fill.
const size = ring => ring.reduce((n, a) => n + small.arcs[a < 0 ? ~a : a].length - 1, 0);
const countries = small.objects.countries.geometries.map(g => {
  const polygons = (g.type === 'Polygon' ? [g.arcs] : g.type === 'MultiPolygon' ? g.arcs : [])
    .map(rings => rings.filter(ring => size(ring) >= 3)).filter(rings => rings.length);
  return { id: g.id ?? '', p: polygons };
}).filter(c => c.p.length);

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../../hugo/static/labs/travels/world.json');
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify({ scale: small.transform.scale.map(v => +v.toFixed(9)), move: small.transform.translate.map(v => +v.toFixed(6)), arcs: small.arcs, countries }));
console.log(countries.length, 'countries,', small.arcs.reduce((n, a) => n + a.length, 0), 'points');
