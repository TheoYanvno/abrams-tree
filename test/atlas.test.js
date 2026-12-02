import { test } from 'node:test';
import assert from 'node:assert';
import { eventsByPeriod, plateFor, related, route, placesIndex } from '../src/lib/atlas.js';
import { EVENTS } from '../src/lib/map.js';

test('every event belongs to one period, in story order', () => {
  const groups = eventsByPeriod();
  assert.strictEqual(groups.reduce((n, g) => n + g.events.length, 0), EVENTS.length);
  assert.strictEqual(groups[0].period.id, 'early');
  for (const g of groups) assert.ok(g.events.every((e, i) => i === 0 || g.events[i - 1].id < e.id), g.period.id);
});

test('pictures, related events, journeys and the places index', () => {
  const call = EVENTS.find((e) => e.book === 'Genesis' && e.chapter === 12);
  const p = plateFor(call);
  assert.strictEqual(p.book, 'Genesis');
  assert.ok(p.chapter <= 12);
  const rel = related(call);
  assert.ok(rel.length >= 1 && rel.every((e) => e.id !== call.id));
  const r = route(EVENTS.slice(0, 5));
  assert.ok(r.every((pt, i) => i === 0 || r[i - 1].id !== pt.id));
  const idx = placesIndex();
  assert.ok(idx.length > 50 && idx.every((pl, i) => i === 0 || idx[i - 1].name.localeCompare(pl.name) <= 0));
});
