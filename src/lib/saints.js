// The saints' feast days and groupings for the Saints page and the calendar. Pure functions, tested in Node.
import { SAINTS } from '../data/saints.js';
import { pascha } from './calendar.js';

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const utc = (y, m, d) => new Date(Date.UTC(y, m - 1, d));
const iso = (d) => d.toISOString().slice(0, 10);
const addDays = (d, n) => new Date(d.getTime() + n * 86400000);

// Feasts that move with Pascha or the weekday, written as the saints' data writes them.
const MOVING = [
  [/the Fifth Sunday of Lent/i, (y) => addDays(pascha(y), -14)],
  [/the Second Sunday of Lent/i, (y) => addDays(pascha(y), -35)],
  [/the first Saturday of November/i, (y) => { const d = utc(y, 11, 1); return addDays(d, (6 - d.getUTCDay() + 7) % 7); }],
];

/**
 * Every feast of a saint in one year, as { date: 'YYYY-MM-DD', label }. The label is what the data says in
 * brackets, if anything ('Dormition'). Dates "on the Old Calendar" are left out: the app keeps the new one.
 */
export function saintFeasts(s, year) {
  const out = [];
  for (const raw of s.feast.split(';')) {
    const part = raw.replace(/\([^)]*Old Calendar\)/i, '').trim();
    for (const [re, fn] of MOVING) if (re.test(part)) out.push({ date: iso(fn(year)), label: '' });
    for (const m of part.matchAll(new RegExp(`(${MONTHS.join('|')}) (\\d{1,2})(?:\\s*\\(([^)]+)\\))?`, 'g'))) {
      out.push({ date: iso(utc(year, MONTHS.indexOf(m[1]) + 1, +m[2])), label: m[3] || '' });
    }
  }
  return out;
}

/** The saint's main feast as 'Month Day' (the first date the data gives), for cards. */
export const mainFeast = (s) => (s.feast.match(new RegExp(`(${MONTHS.join('|')}) \\d{1,2}`)) || [s.feast.split(';')[0]])[0];

/** The next feast of a saint on or after `today` ('YYYY-MM-DD'): { date, label }. */
export function nextFeast(s, today) {
  const y = +today.slice(0, 4);
  return [...saintFeasts(s, y), ...saintFeasts(s, y + 1)].filter((f) => f.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0];
}

/** The saints whose feasts come next after `today`, soonest first, each once. */
export function comingSaints(today, n = 3, list = SAINTS) {
  return list.map((s) => ({ s, f: nextFeast(s, today) })).filter((x) => x.f)
    .sort((a, b) => a.f.date.localeCompare(b.f.date)).slice(0, n);
}

/** The saints remembered on one day, for the calendar. */
export const saintsOn = (date, list = SAINTS) => list.filter((s) => saintFeasts(s, +date.slice(0, 4)).some((f) => f.date === date));

export const CATEGORIES = ['The Theotokos', 'Apostles', 'Prophets', 'Martyrs', 'Equal-to-the-Apostles', 'Holy Hierarchs', 'Monastics', 'Righteous'];

/** Which of CATEGORIES a saint belongs to, from the kind of saint the data names first. */
export function category(s) {
  const k = s.kind;
  if (/Mother of God/.test(k)) return 'The Theotokos';
  if (/Prophet/.test(k)) return 'Prophets';
  if (/martyr/i.test(k)) return 'Martyrs';
  if (/\bApostle\b|Evangelist/.test(k)) return 'Apostles';
  if (/Equal-to-the-Apostles|Enlightener|Apostle/.test(k)) return 'Equal-to-the-Apostles';
  if (/Hierarch/.test(k)) return 'Holy Hierarchs';
  if (/Venerable|Abbot|Monk/.test(k)) return 'Monastics';
  return 'Righteous';
}

/** The name to sort by: 'St. Nicholas of Myra' → 'Nicholas of Myra'. */
export const sortName = (s) => s.name.replace(/^(The Most Holy|Sts?\.)\s+/, '');

/** Saints in the order the page shows them: 'az', 'feast' (by calendar month and day) or 'category'. */
export function grouped(list, by) {
  const groups = new Map();
  const put = (k, s) => { if (!groups.has(k)) groups.set(k, []); groups.get(k).push(s); };
  if (by === 'az') {
    for (const s of [...list].sort((a, b) => sortName(a).localeCompare(sortName(b)))) put(sortName(s)[0], s);
  } else if (by === 'feast') {
    const key = (s) => { const f = mainFeast(s).split(' '); return [MONTHS.indexOf(f[0]), +f[1]]; };
    for (const s of [...list].sort((a, b) => { const x = key(a), y = key(b); return x[0] - y[0] || x[1] - y[1]; })) put(MONTHS[key(s)[0]] ?? 'Moving feasts', s);
  } else if (by === 'category') {
    for (const c of CATEGORIES) for (const s of list) if (category(s) === c) put(c, s);
  } else list.forEach((s) => put('', s));
  return [...groups].map(([title, saints]) => ({ title, saints }));
}
