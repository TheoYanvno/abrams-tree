import { useState } from 'react';
import { ORTHODOXY } from './data/orthodoxy.js';
import { upcoming, longDate, daysUntil, monthGrid, feastsOn, fastOn } from './lib/calendar.js';
import { saintsOn, MONTHS } from './lib/saints.js';
import { today } from './lib/plans.js';

// The Church calendar: a month you can page through, every day marked with its feasts, saints and fasts, and
// beside it the Great Feasts of the coming year. Tap a day to see what the Church keeps on it.

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const away = (n) => (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`);

function DayDetail({ date }) {
  const feasts = feastsOn(date);
  const saints = saintsOn(date);
  const fast = fastOn(date);
  return (
    <section className="card day-detail" aria-live="polite">
      <h2>{longDate(date)}</h2>
      {fast && <p className={`fast-tag ${fast.kind}`}>{fast.name}</p>}
      {feasts.map((f) => (
        <div key={f.name} className="day-feast">
          <h3>{f.name}{f.great && <span className="badge">Great Feast</span>}</h3>
          <p>{f.text}</p>
        </div>
      ))}
      {saints.length > 0 && (
        <>
          <h4>Saints remembered</h4>
          <ul className="day-saints">{saints.map((s) => <li key={s.id}><a href={`#saints/saint/${s.id}`}>{s.name}</a> <span className="muted">{s.kind}</span></li>)}</ul>
        </>
      )}
      {!feasts.length && !saints.length && <p className="muted">No great feast or saint from AbrahamsTree's lists falls on this day. The full calendar of the Church remembers saints every day.</p>}
    </section>
  );
}

export default function Calendar() {
  const now = today();
  const [ym, setYm] = useState([+now.slice(0, 4), +now.slice(5, 7)]);
  const [picked, setPicked] = useState(now);
  const [year, month] = ym;
  const go = (n) => setYm(([y, m]) => { const t = y * 12 + (m - 1) + n; return [Math.floor(t / 12), (t % 12) + 1]; });
  const weeks = monthGrid(year, month);
  const great = upcoming(now).filter((f) => f.great);
  const next = great[0];
  // The next two weeks: the Church's feasts and the saints' days, each once, soonest first.
  const soon = [];
  for (let i = 0; i <= 14; i++) {
    const d = new Date(Date.parse(`${now}T12:00:00Z`) + i * 86400000).toISOString().slice(0, 10);
    const fs = feastsOn(d);
    for (const f of fs) soon.push({ date: d, name: f.name.replace(/\s*\(.*\)$/, ''), great: f.great });
    for (const s of saintsOn(d)) if (!fs.some((f) => f.name.includes(s.name.replace(/^Sts?\. /, '').split(' ')[0]))) soon.push({ date: d, name: s.name, saint: s.id });
  }

  return (
    <div className="cal-layout">
      <div className="cal-main">
        <section className="card cal" aria-label={`${MONTHS[month - 1]} ${year}`}>
          <div className="cal-head">
            <button className="round" onClick={() => go(-1)} aria-label="Previous month">‹</button>
            <h2>{MONTHS[month - 1]} {year}</h2>
            <button className="round" onClick={() => go(1)} aria-label="Next month">›</button>
          </div>
          {(year !== +now.slice(0, 4) || month !== +now.slice(5, 7)) && (
            <button className="link today-link" onClick={() => { setYm([+now.slice(0, 4), +now.slice(5, 7)]); setPicked(now); }}>Back to today</button>
          )}
          <div className="cal-grid" role="grid">
            {WEEKDAYS.map((w) => <div key={w} className="cal-wd" role="columnheader">{w}</div>)}
            {weeks.flat().map((d) => {
              const f = feastsOn(d);
              const s = saintsOn(d);
              const fast = fastOn(d);
              const out = +d.slice(5, 7) !== month;
              const cls = ['cal-day', out && 'out', d === now && 'today', d === picked && 'picked', f.some((x) => x.great) && 'great', fast && `fast-${fast.kind}`].filter(Boolean).join(' ');
              const label = [longDate(d), ...f.map((x) => x.name), ...s.map((x) => x.name), fast?.name].filter(Boolean).join('. ');
              return (
                <button key={d} className={cls} role="gridcell" aria-label={label} aria-pressed={d === picked} onClick={() => setPicked(d)}>
                  <span className="num">{+d.slice(8)}</span>
                  {f[0] && <span className="cal-feast">{f[0].name.replace(/\s*\(.*\)$/, '')}</span>}
                  {!f[0] && s[0] && <span className="cal-saint">{s[0].name}</span>}
                  {(f.length + s.length > 1) && <span className="more">+{f.length + s.length - 1}</span>}
                </button>
              );
            })}
          </div>
          <ul className="cal-key" aria-label="Key">
            <li><span className="sw great" /> Great Feast</li>
            <li><span className="sw season" /> Fasting season</li>
            <li><span className="sw day" /> Fast day</li>
            <li><span className="sw free" /> No fasting</li>
          </ul>
          <p className="muted small">{ORTHODOXY.calendarNote.replace('on the dates below', 'on the dates shown here')}</p>
        </section>
        <DayDetail date={picked} />
      </div>

      <aside className="cal-side" aria-labelledby="holidays">
        <section className="card next-feast">
          <p className="kicker-sm">Next Great Feast</p>
          <h2>{next.name}</h2>
          <p className="when">{longDate(next.date)} · {away(daysUntil(now, next.date)).toLowerCase()}</p>
        </section>
        <section className="card">
          <h2 id="holidays">Important Upcoming Holidays</h2>
          <p className="muted small">Feasts and saints' days in the next two weeks.</p>
          {soon.length ? (
            <ul className="holidays">
              {soon.map((f) => (
                <li key={f.date + f.name}>
                  <button className="link" onClick={() => { setYm([+f.date.slice(0, 4), +f.date.slice(5, 7)]); setPicked(f.date); }}>
                    <span className="hd-date"><b>{MONTHS[+f.date.slice(5, 7) - 1].slice(0, 3)}</b><span>{+f.date.slice(8)}</span></span>
                    <span className="hd-name">{f.name}{f.great && <span className="badge">Great Feast</span>}<span className="muted">{away(daysUntil(now, f.date))}</span></span>
                  </button>
                </li>
              ))}
            </ul>
          ) : <p>No feasts in the next two weeks.</p>}
        </section>
        <section className="card">
          <h2>Fasting seasons</h2>
          <dl className="fasts">
            {ORTHODOXY.fasts.map(([when, text]) => <div key={when}><dt>{when}</dt><dd>{text}</dd></div>)}
          </dl>
        </section>
      </aside>
    </div>
  );
}
