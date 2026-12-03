import { useEffect, useState } from 'react';
import Home from './Home.jsx';
import Bible from './Bible.jsx';
import ReadingPlan from './ReadingPlan.jsx';
import Prayers from './Prayers.jsx';
import BibleMap from './BibleMap.jsx';
import Timeline from './Timeline.jsx';
import Calendar from './Calendar.jsx';
import Profile from './Profile.jsx';
import BookWeek from './BookWeek.jsx';
import Stories from './Stories.jsx';
import Proof from './Proof.jsx';
import Saints from './Saints.jsx';
import StudyBible from './StudyBible.jsx';
import Search from './Search.jsx';
import Atlas, { AtlasTabs } from './Atlas.jsx';
import { parseRoute, pageFor } from './lib/book.js';

// The Study tab also opens a week of the study book (#read/week/12) above your own plan.
// The route names read, pray, map and timeline are printed in the book's QR codes, so they never change.
const Read = ({ route }) => (
  <>
    {route.kind === 'week' && <BookWeek week={Number(route.id)} />}
    <ReadingPlan />
  </>
);

// Every page, in the groups the sidebar shows them in. `title` heads the page; `nav` is its name in the menu.
const PAGES = [
  { id: 'home', title: 'Home', nav: 'Home', group: 'Daily Faith', icon: 'home', Page: Home, wide: true },
  { id: 'bible', title: 'Read the Bible', nav: 'Holy Bible', group: 'Daily Faith', icon: 'bible', Page: Bible },
  { id: 'read', title: 'Bible Study', nav: 'Bible Study', group: 'Daily Faith', icon: 'study', Page: Read },
  { id: 'pray', title: 'Prayers', nav: 'Prayers', group: 'Daily Faith', icon: 'pray', Page: Prayers },
  { id: 'search', title: 'Search', nav: 'Search', group: 'Daily Faith', icon: 'search', Page: Search },
  { id: 'atlas', title: 'Biblical Atlas & Timeline', nav: 'Atlas & Timeline', group: 'Explore', icon: 'map', Page: Atlas, wide: true, ownTitle: true },
  { id: 'map', title: 'Interactive Map', nav: 'Interactive Map', group: 'Explore', icon: 'map', Page: BibleMap, wide: true, hidden: true },
  { id: 'timeline', title: 'Biblical Timeline', nav: 'Biblical Timeline', group: 'Explore', icon: 'glass', Page: Timeline, wide: true, hidden: true },
  { id: 'stories', title: 'Christian Literature', nav: 'Literature', group: 'Explore', icon: 'books', Page: Stories, wide: true },
  { id: 'proof', title: 'Proof: Archaeology and the Bible', nav: 'Proof', group: 'Explore', icon: 'proof', Page: Proof, wide: true },
  { id: 'saints', title: 'Lives of the Saints', nav: 'Saints', group: 'Explore', icon: 'saints', Page: Saints, wide: true, ownTitle: true },
  { id: 'calendar', title: 'Church Calendar', nav: 'Church Calendar', group: 'Explore', icon: 'calendar', Page: Calendar, wide: true },
  { id: 'book', title: 'The Study Bible', nav: 'Study Bible', group: 'Personal', icon: 'volume', Page: StudyBible },
  { id: 'profile', title: 'My Profile', nav: 'My Profile', group: 'Personal', icon: 'profile', Page: Profile },
];
const GROUPS = ['Daily Faith', 'Explore', 'Personal'];

const I = {
  home: <path d="M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4z" />,
  bible: <path d="M3 6.5c3-1.4 6-1.4 9 .5 3-1.9 6-1.9 9-.5V19c-3-1.4-6-1.4-9 .5-3-1.9-6-1.9-9-.5zM12 7v12.5" />,
  study: <><circle cx="12" cy="12" r="8.5" /><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z" /></>,
  calendar: <><rect x="4" y="5.5" width="16" height="14.5" rx="2" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M8 13.5h2M14 13.5h2M8 16.5h2" /></>,
  profile: <><circle cx="12" cy="8.5" r="3.8" /><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  pray: <path d="M12 3.5c-1 2.5-1 5 0 7.5M12 11l-4.5 4.5a2.5 2.5 0 0 0 3.5 3.5l1-1 1 1a2.5 2.5 0 0 0 3.5-3.5L12 11M7 13l-3 3M17 13l3 3" />,
  map: <path d="M3.5 6.5 9 4.5l6 2 5.5-2v13l-5.5 2-6-2-5.5 2zM9 4.5v13M15 6.5v13" />,
  glass: <path d="M7 3.5h10M7 20.5h10M8 3.5c0 5 8 5.5 8 8.5s-8 3.5-8 8.5M16 3.5c0 5-8 5.5-8 8.5s8 3.5 8 8.5" />,
  books: <path d="M5 4v16M9 4v16M13 5l4 15M4 20h16" />,
  proof: <><circle cx="10.5" cy="10.5" r="6" /><path d="m15 15 5.5 5.5M8 10.5h5M10.5 8v5" /></>,
  saints: <><circle cx="9" cy="8.5" r="3" /><path d="M3.5 19c.6-3.5 2.7-5.5 5.5-5.5s4.9 2 5.5 5.5" /><circle cx="16.5" cy="7.5" r="2.5" /><path d="M15.5 12.5c2.6 0 4.4 1.8 5 5" /></>,
  volume: <path d="M6 3.5h11a1.5 1.5 0 0 1 1.5 1.5v15H7.5A1.5 1.5 0 0 1 6 18.5zM6 17h12.5M10 7.5h5" />,
  bell: <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 20.5h4" />,
};
const Icon = ({ name }) => <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" className="icon">{I[name]}</svg>;

const NAV = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'bible', label: 'Bible', icon: 'bible' },
  { id: 'read', label: 'Study', icon: 'study' },
  { id: 'calendar', label: 'Calendar', icon: 'calendar' },
  { id: 'profile', label: 'Profile', icon: 'profile' },
];

const hashNow = () => globalThis.location?.hash ?? '';
const pageOf = (hash) => PAGES.find((p) => p.id === parseRoute(hash).tab) ?? PAGES[0];

function Sidebar({ current, onPick }) {
  return (
    <nav className="sidebar" aria-label="All sections">
      <a className="side-brand" href="#home" onClick={onPick}>
        <span className="side-cross" aria-hidden="true">✝</span>
        <span>AbrahamsTree</span>
      </a>
      {GROUPS.map((g) => (
        <div key={g} className="side-group">
          <p className="side-label">{g}</p>
          {PAGES.filter((p) => p.group === g && !p.hidden).map((p) => (
            <a key={p.id} href={`#${p.id}`} onClick={onPick} aria-current={p.id === current || (p.id === 'atlas' && ['map', 'timeline'].includes(current)) ? 'page' : undefined}>
              <Icon name={p.icon} /><span>{p.nav}</span>
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}

export default function App() {
  const [hash, setHash] = useState(hashNow);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const onHash = () => { setHash(hashNow()); setMenu(false); scrollTo?.(0, 0); };
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);
  const page = pageOf(hash);
  const { Page } = page;
  const route = parseRoute(hash);
  const bookPage = pageFor(hash);
  const home = page.id === 'home';
  const active = NAV.some((n) => n.id === page.id) ? page.id : 'home';

  return (
    <div className={`shell${home ? ' is-home' : ''}`}>
      <aside className="side-fixed"><Sidebar current={page.id} /></aside>
      {menu && (
        <div className="drawer-back" onClick={() => setMenu(false)}>
          <div className="drawer" onClick={(e) => e.stopPropagation()}><Sidebar current={page.id} onPick={() => setMenu(false)} /></div>
        </div>
      )}
      <div className={`app${page.wide ? ' wide' : ''}`}>
        <header className="topbar">
          <button className="round" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}><Icon name="menu" /></button>
          <span className="top-title">{home ? 'AbrahamsTree' : page.nav}</span>
          <a className="round" href="#search" aria-label="Search"><Icon name="search" /></a>
        </header>
        <main>
          {!home && (
            <div className="page-head">
              <p className="crumbs"><a href="#home">{page.group}</a> / {page.hidden ? <><a href="#atlas">Atlas &amp; Timeline</a> / </> : null}{page.nav}</p>
              {!page.ownTitle && <h1 className="page-title">{page.title}</h1>}
            </div>
          )}
          {bookPage && <p className="book-page">📕 This goes with Volume {bookPage.volume}, page {bookPage.page} of the AbrahamsTree Study Bible.</p>}
          {['map', 'timeline'].includes(page.id) && <AtlasTabs current={page.id} />}
          <Page key={hash} route={route} />
          {!home && (
            <footer className="muted">
              Bible text from public-domain translations (the World English Bible first), read in <a href="https://theoyanvno.github.io/SuperBook/">SuperBook</a>.
              Map data from <a href="https://www.naturalearthdata.com/">Natural Earth</a>. Engravings by Gustave Doré (1866, public domain).
            </footer>
          )}
        </main>
        <nav className="bottom-nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-current={n.id === active ? 'page' : undefined}>
              <Icon name={n.icon} /><span>{n.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
