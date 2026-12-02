// The Church calendar for the Calendar tab: the date of Pascha in any year, the movable feasts that
// hang from it, and the next twelve months of feasts in date order. Fixed feasts use the dates in
// src/data/orthodoxy.js (the Revised Julian calendar most Orthodox churches keep). Pure functions,
// tested in Node.
import { ORTHODOXY } from '../data/orthodoxy.js';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** 'YYYY-MM-DD' for a UTC date. */
export const iso = (d) => d.toISOString().slice(0, 10);
const utc = (y, m, d) => new Date(Date.UTC(y, m - 1, d));
const addDays = (d, n) => new Date(d.getTime() + n * 86400000);

/** Orthodox Pascha in a year (1900 to 2099), as a UTC date on the civil (Gregorian) calendar. */
export function pascha(year) {
  const a = year % 4, b = year % 7, c = year % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31);
  const day = ((d + e + 114) % 31) + 1;
  return addDays(utc(year, month, day), 13);          // Julian date + 13 days in this century
}

const MOVABLE = {
  'The Sunday before Pascha': -7,
  'Forty days after Pascha': 39,
  'Fifty days after Pascha': 49,
};

/** The date of one feast in a year, from its date text ('August 6', 'Forty days after Pascha', or 'Pascha'). */
export function feastDate(when, year) {
  if (when === 'Pascha') return pascha(year);
  if (when in MOVABLE) return addDays(pascha(year), MOVABLE[when]);
  const [month, day] = when.split(' ');
  return utc(year, MONTHS.indexOf(month) + 1, Number(day));
}

/** Every feast as { date, name, text, great }, for the year after `today` ('YYYY-MM-DD'), in date order. */
export function upcoming(today, data = ORTHODOXY) {
  const start = utc(+today.slice(0, 4), +today.slice(5, 7), +today.slice(8, 10));
  const end = addDays(start, 365);
  const all = [
    ['Pascha', data.pascha[0], data.pascha[1], true],
    ...data.feasts.map(([when, name, text]) => [when, name, text, true]),
    ...data.otherFeasts.map(([when, name, text]) => [when, name, text, false]),
  ];
  const out = [];
  for (const year of [start.getUTCFullYear(), start.getUTCFullYear() + 1]) {
    for (const [when, name, text, great] of all) {
      const date = feastDate(when, year);
      if (date >= start && date < end) out.push({ date: iso(date), name, text, great });
    }
  }
  return out.sort((x, y) => x.date.localeCompare(y.date) || Number(y.great) - Number(x.great));
}

/** A date for people: '2027-05-02' → 'Sunday, May 2, 2027'. */
export function longDate(isoDate) {
  const d = utc(+isoDate.slice(0, 4), +isoDate.slice(5, 7), +isoDate.slice(8, 10));
  const wd = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d.getUTCDay()];
  return `${wd}, ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

/** Whole days from one date to another (both 'YYYY-MM-DD'). */
export const daysUntil = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 86400000);

/** The weeks of a month for a calendar grid, Sunday first: 'YYYY-MM-DD' strings, with days of the months around it. */
export function monthGrid(year, month) {
  const first = utc(year, month, 1);
  const start = addDays(first, -first.getUTCDay());
  const weeks = [];
  for (let d = start; weeks.length < 6; ) {
    const week = [];
    for (let i = 0; i < 7; i++, d = addDays(d, 1)) week.push(iso(d));
    weeks.push(week);
    if (d.getUTCMonth() !== month - 1) break;
  }
  return weeks;
}

/** The Great Feasts and other feasts of the Church on one day, as { name, text, great }. */
export function feastsOn(date, data = ORTHODOXY) {
  const year = +date.slice(0, 4);
  const all = [
    ['Pascha', data.pascha[0], data.pascha[1], true],
    ...data.feasts.map(([when, name, text]) => [when, name, text, true]),
    ...data.otherFeasts.map(([when, name, text]) => [when, name, text, false]),
  ];
  return all.filter(([when]) => iso(feastDate(when, year)) === date).map(([, name, text, great]) => ({ name, text, great }));
}

/**
 * Whether a day is a fast, as { kind, name } or null. kind is 'season' (a fasting season), 'day' (a Wednesday or
 * Friday, or a strict fast day) or 'free' (a week when the Church does not fast at all).
 */
export function fastOn(date) {
  const year = +date.slice(0, 4);
  const d = utc(year, +date.slice(5, 7), +date.slice(8, 10));
  const p = pascha(year);
  const from = (n) => addDays(p, n);
  const between = (a, b) => d >= a && d <= b;
  const md = date.slice(5);
  if (md >= '12-25' || md <= '01-04') return { kind: 'free', name: 'The Twelve Days of Christmas: no fasting' };
  if (between(from(1), from(6))) return { kind: 'free', name: 'Bright Week: no fasting' };
  if (between(from(50), from(55))) return { kind: 'free', name: 'The week after Pentecost: no fasting' };
  if (between(from(-69), from(-64))) return { kind: 'free', name: 'The week after the Publican and the Pharisee: no fasting' };
  if (between(from(-55), from(-49))) return { kind: 'season', name: 'Cheesefare Week: no meat' };
  if (between(from(-48), from(-1))) return { kind: 'season', name: d >= from(-6) ? 'Holy Week' : 'Great Lent' };
  const apostles = from(57);
  if (d >= apostles && md <= '06-28') return { kind: 'season', name: 'The Apostles\' Fast' };
  if (md >= '08-01' && md <= '08-14') return { kind: 'season', name: 'The Dormition Fast' };
  if (md >= '11-15' && md <= '12-24') return { kind: 'season', name: 'The Nativity Fast' };
  if (['01-05', '08-29', '09-14'].includes(md)) return { kind: 'day', name: 'A strict fast day' };
  if (d.getUTCDay() === 3 || d.getUTCDay() === 5) return { kind: 'day', name: d.getUTCDay() === 3 ? 'Wednesday fast' : 'Friday fast' };
  return null;
}
