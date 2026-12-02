import { weeks, WEEKS_PER_VOLUME, route } from './lib/book.js';
import { bookById } from './lib/books.js';
import { load } from './lib/storage.js';
import { dayNumber, today } from './lib/plans.js';

// The printed AbrahamsTree Study Bible: its five volumes, the books each one covers, and a link to every week's
// page in the app. If you follow the whole-Bible plan, the week you are on is marked.

const ALL = weeks();
const name = (id) => bookById(id)?.label ?? id;

export default function StudyBible() {
  const setup = load('abramstree.plan', null);
  const current = setup?.planId === 'bible-year' ? Math.floor(dayNumber(setup.start, today()) / 7) + 1 : null;
  const vols = [1, 2, 3, 4].map((v) => {
    const ws = ALL.slice((v - 1) * WEEKS_PER_VOLUME, v * WEEKS_PER_VOLUME);
    const first = ws[0].days[0].chapters[0].book;
    const lastDay = ws.at(-1).days.at(-1);
    return { v, ws, from: name(first), to: name(lastDay.chapters.at(-1).book) };
  });
  return (
    <>
      <section className="card">
        <p>The <b>AbrahamsTree Study Bible</b> prints the whole Bible, every book of the Orthodox Old Testament included, in the World English Bible. It comes in four 6 × 9 volumes of thirteen weeks each, with a fifth volume of prayers. Each week opens with its lesson, a saint, a Doré engraving and a map, and every week has a page here in the app.</p>
        {current && current >= 1 && current <= 52 && <a className="primary" href={route('read', 'week', current)}>Open this week: Week {current} ›</a>}
      </section>
      {vols.map(({ v, ws, from, to }) => (
        <section key={v} className="card volume">
          <p className="kicker-sm">Volume {v}</p>
          <h2>Weeks {ws[0].week}–{ws.at(-1).week} · {from} to {to}</h2>
          <div className="week-links">
            {ws.map((w) => (
              <a key={w.week} href={route('read', 'week', w.week)} className={w.week === current ? 'on' : undefined} title={w.days.map((d) => d.text).join('; ')}>
                {w.week}
              </a>
            ))}
          </div>
        </section>
      ))}
      <section className="card volume">
        <p className="kicker-sm">Volume 5</p>
        <h2>The Prayer Book</h2>
        <p>Every prayer of the library on its own page with its study notes, in sixteen parts, with how to pray, a morning and evening rule, and pages for the living and the departed.</p>
        <a className="ghost" href={route('pray', 'library')}>Open the Prayer Library ›</a>
      </section>
    </>
  );
}
