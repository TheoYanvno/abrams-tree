import { VERSES, verseFor, verseText } from './data/verses.js';
import { BLURBS } from './data/saints.js';
import { LIBRARY } from './data/library.js';
import { STORIES, KINDS } from './data/literature.js';
import { BOOKS, bookById } from './lib/books.js';
import { planById, schedule, dayNumber, today } from './lib/plans.js';
import { completion, empty } from './lib/progress.js';
import { load } from './lib/storage.js';
import { upcoming, longDate, daysUntil } from './lib/calendar.js';
import { saintsOn, comingSaints, mainFeast } from './lib/saints.js';
import { route } from './lib/book.js';
import SaintIcon from './SaintIcon.jsx';
import LitArt from './LitArt.jsx';

// Home: Christ's icon over Abraham's oak, then "Your daily walk with God" (the verse, saint and prayer of the
// day), where you left off, every part of the app, the saint or feast of this week, a few stories from Christian
// literature, and a closing word from John 15.

const dayOfYear = (d) => Math.floor((Date.parse(d) - Date.parse(`${d.slice(0, 4)}-01-01`)) / 86400000);
const away = (n) => (n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`);
const firstLine = (t, n = 110) => { const s = t.split('\n')[0]; return s.length > n ? `${s.slice(0, n - 2).replace(/\s+\S*$/, '')}…` : s; };

const Laurel = ({ flip }) => (
  <svg className={`laurel${flip ? ' flip' : ''}`} viewBox="0 0 40 90" aria-hidden="true">
    <path d="M30 86 Q8 60 20 6" fill="none" stroke="currentColor" strokeWidth="2" />
    {[14, 26, 38, 50, 62, 74].map((y) => <g key={y}><ellipse cx="15" cy={y} rx="7" ry="3" transform={`rotate(-35 15 ${y})`} fill="currentColor" /><ellipse cx="26" cy={y + 5} rx="6" ry="2.6" transform={`rotate(35 26 ${y + 5})`} fill="currentColor" /></g>)}
  </svg>
);

const I = {
  calendar: <><rect x="4" y="5.5" width="16" height="14.5" rx="2" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M8 13.5h2M14 13.5h2M8 16.5h2" /></>,
  book: <path d="M3 6.5c3-1.4 6-1.4 9 .5 3-1.9 6-1.9 9-.5V19c-3-1.4-6-1.4-9 .5-3-1.9-6-1.9-9-.5zM12 7v12.5" />,
  quill: <path d="M20 3.5C12 4 7 9 5.5 18.5M20 3.5c-1 5-4 8.5-9 10M5.5 18.5 4 21M9 12h4" />,
  star: <path d="M12 2.5v19M2.5 12h19M5.5 5.5l13 13M18.5 5.5l-13 13" />,
};
const Ico = ({ n }) => <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">{I[n]}</svg>;

const EXPLORE = [
  ['Holy Scripture', '#bible', 'img/bible.jpg'], ['Study Bible', '#book', 'img/study.jpg'], ['Prayer Library', route('pray', 'library'), 'img/prayers.jpg'],
  ['Lives of the Saints', '#saints', 'img/saints.jpg'], ['Biblical Atlas', '#atlas', 'img/map.jpg'], ['Biblical Timeline', '#timeline', 'img/timeline.jpg'],
  ['Religious Literature', '#stories', 'img/stories.jpg'], ['Christian Traditions', route('stories', 'kind', 'tradition'), 'dore/162.jpg'],
  ['Church Calendar', '#calendar', 'dore/198.jpg'], ['Study Plans', '#read', 'dore/175.jpg'],
];

function Journey() {
  const place = load('abramstree.reader', null);
  const setup = load('abramstree.plan', null);
  const plan = setup && planById(setup.planId);
  let readPct = 0;
  if (place) {
    const before = BOOKS.slice(0, BOOKS.findIndex((b) => b.id === place.book)).reduce((n, b) => n + b.chapters, 0);
    readPct = Math.round(((before + place.chapter) / BOOKS.reduce((n, b) => n + b.chapters, 0)) * 100);
  }
  const days = plan ? schedule(plan).length : 0;
  const stats = plan ? completion(load(`abramstree.progress.${plan.id}`, empty()), days) : null;
  const dayNow = plan ? Math.min(Math.max(dayNumber(setup.start, today()) + 1, 1), days) : 0;
  return (
    <section className="panel journey" aria-labelledby="journey">
      <h2 id="journey" className="panel-title"><Ico n="book" /> Continue Your Journey</h2>
      <a className="j-row" href="#bible">
        <img src="img/bible.jpg" alt="" loading="lazy" />
        <span className="j-body">
          <span className="j-eyebrow">{place ? 'Last read' : 'Start reading'}</span>
          <b>{place ? `${bookById(place.book)?.label ?? place.book} — Chapter ${place.chapter}` : 'Genesis — Chapter 1'}</b>
          <span className="j-bar"><span style={{ width: `${readPct}%` }} /></span><span className="j-pct">{readPct}% of the Bible</span>
        </span>
      </a>
      <a className="j-row" href="#read">
        <img src="img/study.jpg" alt="" loading="lazy" />
        <span className="j-body">
          <span className="j-eyebrow">{plan ? 'Active study plan' : 'No plan yet'}</span>
          <b>{plan ? plan.name : 'Choose a reading plan'}</b>
          {plan ? <><span className="small">Day {dayNow} of {days}</span><span className="j-bar"><span style={{ width: `${stats.percent}%` }} /></span><span className="j-pct">{stats.percent}%</span></>
            : <span className="small">The whole Bible in a year, the Gospels in 40 days, and more</span>}
        </span>
      </a>
      <a className="primary resume" href="#read">{plan ? 'Resume Reading' : 'Begin Studying'} <span aria-hidden="true">→</span></a>
    </section>
  );
}

export default function Home() {
  const now = today();
  const verse = verseFor(now);
  const todays = saintsOn(now);
  const coming = comingSaints(now, 6);
  const saint = todays[0] ?? coming[0].s;
  const prayer = LIBRARY[dayOfYear(now) % LIBRARY.length];
  const feasts = upcoming(now);
  const great = feasts.find((f) => f.great);
  const week = coming.find(({ s, f }) => s.id !== saint.id && daysUntil(now, f.date) <= 7) ?? coming[1];
  const lit = [0, 1, 2].map((i) => STORIES[(dayOfYear(now) * 3 + i * 11) % STORIES.length]);
  const vine = VERSES.find((v) => v[4] === 'John 15:5');

  return (
    <div className="home2">
      <section className="hero2">
        <div className="hero2-icon"><img className="hero-christ" src="dore/187.jpg" alt="The Transfiguration, engraving by Gustave Doré" title="The Transfiguration, Gustave Doré" /></div>
        <div className="hero2-text">
          <span className="hero2-cross" aria-hidden="true">✝</span>
          <p className="hero2-brand">AbrahamsTree</p>
          <h1>Rooted in Scripture.<br />Growing in Faith.</h1>
          <p className="hero2-sub">Discover the Word of God, the lives of the saints and the richness of sacred tradition.</p>
          <div className="hero2-btns">
            <a className="hbtn red" href="#bible"><Ico n="book" /> Read the Bible</a>
            <a className="hbtn gold" href="#read"><Ico n="star" /> Begin Studying</a>
          </div>
        </div>
      </section>

      <div className="home2-body">
        <div className="walk-head">
          <Laurel /><div><h2>Your Daily Walk with God</h2><p>{longDate(now)}</p></div><Laurel flip />
        </div>

        <div className="daily">
          <figure className="votd">
            <svg className="votd-book" viewBox="0 0 48 32" aria-hidden="true"><path d="M2 6c7-3 15-3 22 2 7-5 15-5 22-2v22c-7-3-15-3-22 2-7-5-15-5-22-2zM24 8v22" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
            <p className="votd-label">Verse of the Day</p>
            <blockquote>“{verseText(verse[5])}”</blockquote>
            <figcaption>{verse[4]} · WEB</figcaption>
          </figure>
          <article className="dcard">
            <div className="dcard-art saint-art"><SaintIcon id={saint.id} label={saint.name} /></div>
            <p className="dcard-label">{todays.length ? 'Saint of the Day' : `Next feast · ${mainFeast(saint)}`}</p>
            <h3>{saint.name}</h3>
            <p className="dcard-sub">{saint.kind}</p>
            <a className="pill" href={`#saints/saint/${saint.id}`}>View Life <span aria-hidden="true">→</span></a>
          </article>
          <article className="dcard">
            <div className="dcard-art"><img src="img/prayers.jpg" alt="" loading="lazy" /></div>
            <p className="dcard-label">Prayer of the Day</p>
            <h3>{prayer.title}</h3>
            <p className="dcard-sub">{firstLine(prayer.text, 90)}</p>
            <a className="pill" href={route('pray', 'prayer', prayer.id)}>Read Prayer <span aria-hidden="true">→</span></a>
          </article>
        </div>

        <div className="quick">
          <a href="#calendar"><Ico n="calendar" /><span><b>Church Calendar</b><span>{great.name.replace(/\s*\(.*\)$/, '')} {away(daysUntil(now, great.date))}</span></span><i aria-hidden="true">→</i></a>
          <a href="#read"><Ico n="book" /><span><b>Daily Readings</b><span>Today's chapters in your reading plan</span></span><i aria-hidden="true">→</i></a>
          <a href="#calendar"><Ico n="quill" /><span><b>Today in the Church</b><span>The feasts, saints and fasts of today</span></span><i aria-hidden="true">→</i></a>
        </div>

        <div className="home-cols">
          <Journey />
          <section className="panel" aria-labelledby="explore">
            <h2 id="explore" className="panel-title"><Ico n="star" /> Explore the Christian Faith</h2>
            <nav className="explore">
              {EXPLORE.map(([t, href, img]) => (
                <a key={t} href={href}><img src={img} alt="" loading="lazy" /><span>{t}</span></a>
              ))}
            </nav>
          </section>
        </div>

        <div className="home-cols wide-left">
          <section className="panel" aria-labelledby="thisweek">
            <h2 id="thisweek" className="panel-title"><Ico n="quill" /> This Week in the Church</h2>
            <div className="week-feature">
              <SaintIcon id={week.s.id} label={week.s.name} className="saint-icon wf-icon" />
              <div>
                <h3>{week.s.name}</h3>
                <span className="date-pill">{longDate(week.f.date).replace(/, \d{4}$/, '')} · {away(daysUntil(now, week.f.date))}</span>
                <p>{BLURBS[week.s.id]} {week.s.known}</p>
                <a className="primary" href={`#saints/saint/${week.s.id}`}>Read the Life <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </section>
          <section className="panel" aria-labelledby="featlit">
            <h2 id="featlit" className="panel-title"><Ico n="book" /> Featured in Christian Literature</h2>
            <ul className="lit-list">
              {lit.map((s) => (
                <li key={s.id}><a href={route('stories', 'story', s.id)}>
                  <LitArt story={s} />
                  <span><b>{s.title}</b><span>{KINDS[s.kind].label}: {firstLine(s.story, 80)}</span></span>
                  <i aria-hidden="true">›</i>
                </a></li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="faith-band">
        <img src="img/logo.svg" alt="" width="120" height="105" />
        <div className="fb-main">
          <h2>One Faith. A Rich History.</h2>
          <p>AbrahamsTree makes Holy Scripture, the lives of the saints and the prayers of the Church easy to read and study, for everyone.</p>
        </div>
        <blockquote className="fb-quote">“I am the vine. You are the branches.”<cite>{vine ? 'John 15:5 · WEB' : 'John 15:5'}</cite></blockquote>
      </section>
      <footer className="home-foot">
        <nav><a href="https://github.com/TheoYanvno/abrams-tree#readme">About</a><a href="#book">Study Bible</a><a href={route('pray', 'library')}>Prayer Library</a><a href="https://theoyanvno.github.io/SuperBook/">SuperBook</a></nav>
        <p>Bible text from the World English Bible (public domain). Engravings by Gustave Doré (1866, public domain). Map data from Natural Earth.</p>
      </footer>
    </div>
  );
}
