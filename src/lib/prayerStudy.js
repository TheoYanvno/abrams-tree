// Studying the prayers: which prayers of the library a reader has studied (read with their notes) and which they
// have learned by heart. Pure functions over a plain object, stored in localStorage like the reading progress.
//   state = { studied: { [prayerId]: 'YYYY-MM-DD' }, heart: { [prayerId]: 'YYYY-MM-DD' } }

export const emptyStudy = () => ({ studied: {}, heart: {} });

/** Mark (on = a date) or unmark (on = null) a prayer as 'studied' or learned by 'heart'. Learning by heart means it was studied too. */
export function setMark(state, id, field, on) {
  const next = { studied: { ...state.studied }, heart: { ...state.heart } };
  if (on) { next[field][id] = on; if (field === 'heart' && !next.studied[id]) next.studied[id] = on; }
  else { delete next[field][id]; if (field === 'studied') delete next.heart[id]; }
  return next;
}

/** How far through the prayers: { studied, heart, total, percent } (percent of prayers studied). */
export function studySummary(state, prayers) {
  const ids = new Set(prayers.map((p) => p.id));
  const studied = Object.keys(state.studied).filter((id) => ids.has(id)).length;
  const heart = Object.keys(state.heart).filter((id) => ids.has(id)).length;
  return { studied, heart, total: prayers.length, percent: prayers.length ? Math.round((studied / prayers.length) * 100) : 0 };
}

/** The next prayer to study: the first not yet studied, in the library's order (daily prayers first). */
export const nextPrayer = (state, prayers) => prayers.find((p) => !state.studied[p.id]) ?? null;

/** How many crosses of `count` are gold: a list of fill amounts from 0 to 1, for a percent from 0 to 100. */
export function crossFills(percent, count = 10) {
  const gold = (Math.max(0, Math.min(100, percent)) / 100) * count;
  return Array.from({ length: count }, (_, i) => Math.max(0, Math.min(1, gold - i)));
}
