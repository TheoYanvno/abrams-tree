// The Biblical Atlas & Timeline: the map events grouped into the 13 historical periods in story order, the Doré
// engraving nearest each event's chapter, and the events related to one (same place, and those just before and
// after it). Pure functions, tested in Node.
import { EVENTS, PLACES, placeById, project } from './map.js';
import { PERIODS, periodIdFor } from '../data/history.js';
import { plate } from './dore.js';
import PLATES from '../data/dore.json' with { type: 'json' };

/** Each period with its events, in story order: [{ period, events }], leaving out periods with none. */
export function eventsByPeriod(events = EVENTS) {
  return PERIODS.map((period) => ({ period, events: events.filter((e) => periodIdFor(e) === period.id) })).filter((g) => g.events.length);
}

/** The Doré engraving for an event: in its book, the last one at or before its chapter, else the first after it. */
export function plateFor(event) {
  const inBook = Object.entries(PLATES).filter(([, p]) => p.book === event.book).sort((a, b) => a[1].chapter - b[1].chapter);
  if (!inBook.length) return null;
  const before = inBook.filter(([, p]) => p.chapter <= event.chapter).at(-1);
  return plate((before || inBook[0])[0]);
}

/** Up to `n` related events: others at the same place first, then the ones just before and after in its period. */
export function related(event, n = 3, events = EVENTS) {
  const out = events.filter((e) => e.place === event.place && e.id !== event.id);
  const group = events.filter((e) => periodIdFor(e) === periodIdFor(event));
  const i = group.findIndex((e) => e.id === event.id);
  for (const e of [group[i + 1], group[i - 1], group[i + 2], group[i - 2]]) if (e && !out.includes(e) && e.id !== event.id) out.push(e);
  return out.slice(0, n);
}

/** The journey of a list of events: the map points of its places, each place once in a row. */
export function route(events) {
  const pts = [];
  for (const e of events) {
    const p = project(placeById(e.place));
    if (!pts.length || pts.at(-1).id !== e.place) pts.push({ id: e.place, ...p });
  }
  return pts;
}

/** Every place with how many events happened there, A to Z. */
export const placesIndex = (events = EVENTS) => PLACES.map((p) => ({ ...p, count: events.filter((e) => e.place === p.id).length }))
  .filter((p) => p.count).sort((a, b) => a.name.localeCompare(b.name));
