// Builds Volume 5 of the AbrahamsTree Study Bible: the prayer book. Same 6 x 9 KDP page and style as volumes
// 1–4. It holds every prayer of the app's Prayer Library (src/data/library.js) in sixteen parts, one per category,
// each prayer on its own page with its study notes: how it came about, where it draws from Scripture, the saint
// most known for it, and how to pray it. Before the parts come How to pray and a simple rule of morning and
// evening prayer; after them, pages to remember the living and the departed, a prayer list, an index of prayers,
// an index of Scripture, sources and journal pages. Every QR code opens the same prayer or part in the app, and the
// build adds the page numbers to src/data/bookPages.json so the app can show them.
//
// Run with `npm run prayerbook` (needs Playwright). It writes book/AbrahamsTree Study Bible - Volume 5.pdf.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { resolve, dirname, join } from 'node:path';
import { route, APP_URL } from '../src/lib/book.js';
import { CATEGORIES, LIBRARY, SOURCES, HOW_TO_PRAY, KINDS, prayerById, prayersIn, homeOf } from '../src/data/library.js';
import { CSS } from './book_style.mjs';

const require = createRequire(import.meta.url);
const QRCode = require('./vendor/qrcode/index.js');
const QRLevel = require('./vendor/qrcode/QRErrorCorrectLevel.js');
const HERE = dirname(fileURLToPath(import.meta.url));

const VOL = 5;
const NAME = 'AbrahamsTree Study Bible';
const AUTHOR = 'Theo Yanvno';
const BASE = `book/${NAME} - Volume ${VOL}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const lines = (n, cls = 'line') => Array.from({ length: n }, () => `<div class="${cls}"></div>`).join('');
const marker = (id) => `<span class="mk">@@${id}@@</span>`;
const sheet = (cls, inner, plain = false) => `<section class="sheet ${cls}${plain ? ' plain' : ''}">${inner}</section>`;

function qr(link, size = '0.8in') {
  const code = new QRCode(-1, QRLevel.M);
  code.addData(APP_URL + link);
  code.make();
  const n = code.getModuleCount(), q = 4;
  let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (code.isDark(r, c)) d += `M${c + q} ${r + q}h1v1h-1z`;
  return `<svg class="qr" style="width:${size};height:${size}" viewBox="0 0 ${n + 2 * q} ${n + 2 * q}" shape-rendering="crispEdges">`
    + `<rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
const PRINT_QR = false;                                           // no QR codes or app mentions for now
const qrBox = (link, label) => (PRINT_QR ? `<div class="qrbox">${qr(link)}<span>${esc(label)}</span></div>` : '');

// ---- the rule of prayer: the order of a simple morning and evening rule, from the library ---------------------
const RULE = {
  morning: ['heavenly-king', 'trisagion', 'lords-prayer', 'creed', 'psalm-51', 'optina', 'guardian-angel', 'patron-saint', 'axion-estin'],
  evening: ['trisagion', 'lords-prayer', 'macarius-evening', 'examen', 'guardian-angel', 'precious-cross', 'ioannikios', 'into-your-hand'],
};

// ---- the Scripture index: every passage in the study notes, in the order of the Orthodox Bible ---------------
const BIBLE_ORDER = Object.keys(JSON.parse(gunzipSync(await readFile(join(HERE, 'data/web.json.gz'))).toString('utf8')));
const BOOK_NAME = { Psalm: 'Psalms', 'Prayer of Manasseh': 'Prayer of Manasses' };
function scriptureIndex() {
  const rows = [];
  for (const p of LIBRARY) {
    const refs = [...(p.ref ? [p.ref] : []), ...p.scripture.map(([r]) => r)];
    for (const ref of refs) {
      const m = ref.match(/^((?:\d )?[A-Za-z][A-Za-z ]*?)\s+(\d[\d:–,; ]*.*)$/);
      if (!m) continue;
      const book = BOOK_NAME[m[1]] ?? m[1];
      const order = BIBLE_ORDER.indexOf(book);
      rows.push({ book, show: m[1] === 'Psalm' ? 'Psalms' : m[1], at: m[2], order: order < 0 ? 999 : order, ch: parseInt(m[2], 10), p: p.id });
    }
  }
  rows.sort((a, b) => a.order - b.order || a.ch - b.ch || a.at.localeCompare(b.at));
  return rows;
}

// ---- pages ----------------------------------------------------------------------------------------------------

function prayerHtml(p, pages, span) {
  const cat = CATEGORIES.find((c) => c.id === homeOf(p));
  const also = p.cats.slice(1).map((c) => CATEGORIES.find((x) => x.id === c).name);
  return `<section class="pr${span === 't' ? ' tight' : ''}" style="min-height:${span === 2 ? '15.2in' : '7.55in'}">${marker('P' + p.id)}
    <div class="head"><div><div class="kicker">${esc(cat.name)} · ${esc(KINDS[p.kind].label)}${p.ref ? ` · ${esc(p.ref)}` : ''}</div><h2>${esc(p.title)}</h2></div>${qrBox(route('pray', 'prayer', p.id), 'Open in the app')}</div>
    <div class="ptext">${p.text.split('\n').map((l) => `<p>${esc(l)}</p>`).join('')}</div>
    <h3>How it came about</h3><p>${esc(p.origin)}</p>
    <h3>Where it draws from Scripture</h3><ul class="srefs">${p.scripture.map(([r, n]) => `<li><b>${esc(r)}</b> ${esc(n)}</li>`).join('')}</ul>
    <h3>The saint most known for it</h3><p>${esc(p.saint)}</p>
    <h3>How to pray it</h3><p>${esc(p.how)}</p>
    <p class="src">${esc(KINDS[p.kind].source)}${also.length ? ` Also in: ${esc(also.join(', '))}.` : ''}</p>
    <div class="fillnotes"><div class="label">My notes</div></div>
  </section>`;
}

function bookHtml(found, spans) {
  const pg = (key) => (found ? found[key] ?? '' : '');
  const out = [];
  out.push(sheet('title', `<div class="cross">☦</div><h1>AbrahamsTree</h1><div class="sub">Study Bible</div><div class="rule"></div>
    <div class="vol">Volume ${VOL}</div><div class="range">The Prayer Book</div>
    <p class="tag">Prayers of the Orthodox Church for every need, with how each one came about, its Scripture, its saint, and how to pray it.</p><div class="author">${AUTHOR}</div>`, true));
  out.push(sheet('copyright', `<div class="bottom small">
      <p><b>AbrahamsTree Study Bible, Volume ${VOL}: The Prayer Book</b></p>
      <p>Copyright © 2026 ${AUTHOR}. All rights reserved for the notes, the English wording of the traditional prayers, the prayers written for this book, and the arrangement.</p>
      <p>Scripture prayers are from the World English Bible (WEB), which is in the public domain, with Psalms numbered as in the Hebrew. The traditional prayers are the ancient prayers of the Orthodox Church, given here in the author's own English wording. Prayers marked "Written for AbrahamsTree" are new, and built from the Scripture listed with them.</p>
      <p>For more prayers, see the Orthodox Church in America (oca.org), the Greek Orthodox Archdiocese of America (goarch.org), and <i>Orthodox Daily Prayers</i> (St. Tikhon's Seminary Press, 1982), free on Project Gutenberg.</p>
      <p>This book is for prayer at home. Your priest is your guide in the life of prayer: ask him about your rule, and about anything here.</p></div>`, true));
  out.push(sheet('how', `${marker('HOW')}<h2>How to use this book</h2>
    <p>This is a prayer book and a study book in one. It holds ${LIBRARY.length} prayers of the Orthodox Church in sixteen parts, from Daily Prayers to Evening and Sleep.</p>
    <ol class="how">
      <li><b>Begin with How to Pray</b> and the simple rule of morning and evening prayer that follows it. Ask your priest to help you shape your own rule.</li>
      <li><b>Find a prayer for any need</b> in the sixteen parts. Each part opens with a list of its prayers and their pages, including prayers printed in other parts.</li>
      <li><b>Study each prayer</b> on its page: how it came about, where it draws from Scripture, the saint most known for it, and how to pray it.</li>
      <li><b>Look up the verses</b> in your Bible or in volumes 1 to 4. The Scripture index at the back lists every passage in order.</li>
      <li><b>Write as you go:</b> each prayer page ends with lines for your notes, and there are pages to remember the living and the departed, a prayer list and a journal.</li>
    </ol><div class="center">${qrBox(route('pray', 'library'), 'Scan to open the Prayer Library')}</div>`));
  const toc = [['How to use this book', 'HOW'], ['How to pray', 'PRAY'], ['A simple rule of prayer', 'RULE'],
    ...CATEGORIES.map((c, i) => [`${i + 1}. ${c.name}`, 'C' + c.id]),
    ['Those I pray for', 'NAMES'], ['Index of prayers', 'INDEX'], ['Index of Scripture', 'SINDEX'], ['Sources and further reading', 'SOURCES'], ['Journal', 'JOURNAL']];
  out.push(sheet('contents', `<h2>Contents</h2><div class="toc">${toc.map(([t, k]) => `<div><span>${esc(t)}</span><b>${pg(k)}</b></div>`).join('')}</div>
    <blockquote>Evening, morning, and at noon, I will cry out in distress. He will hear my voice.<cite>Psalm 55:17</cite></blockquote>`));
  out.push(sheet('start', `<h2>My life of prayer</h2>
    <div class="field">This book belongs to ${lines(1, 'fill')}</div><div class="field">My patron saint ${lines(1, 'fill')}</div>
    <div class="field">My name day ${lines(1, 'fill')}</div><div class="field">My priest ${lines(1, 'fill')}</div>
    <p>"Pray without ceasing" (1 Thessalonians 5:17). Start with a few prayers you can keep every day, and let them grow.</p>
    <h3>What I want to ask of God</h3>${lines(9)}`));

  // How to pray, and the rule
  out.push(`<section class="faith">${marker('PRAY')}<h2>How to pray</h2>
    <p>Prayer is talking with God, and listening. Orthodox Christians pray with the words the Church has handed down, and with their own words too. The prayers in this book are a school of prayer: say them often enough and they teach the heart to speak to God.</p>
    <dl>${HOW_TO_PRAY.map(([h, t]) => `<dt>${esc(h)}</dt><dd>${esc(t)}</dd>`).join('')}</dl>
    <h2 class="pb">${marker('RULE')}A simple rule of prayer</h2>
    <p>This is a short form of the morning and evening prayers in Orthodox prayer books. It takes about ten minutes. On the busiest days, keep at least St. Seraphim's rule (below).</p>
    ${['morning', 'evening'].map((k) => `<h3>${k === 'morning' ? 'In the morning' : 'In the evening, before sleep'}</h3>
      <table class="rule">${RULE[k].map((id) => { const p = prayerById(id); return `<tr><td class="box">☐</td><td>${esc(p.title)}</td><td class="pg">${pg('P' + id)}</td></tr>`; }).join('')}</table>`).join('')}
    <h3>St. Seraphim's rule</h3>
    <p>St. Seraphim of Sarov gave this rule to people who could not keep a longer one: in the morning, at noon and in the evening, say the Lord's Prayer three times (page ${pg('Plords-prayer')}), "Rejoice, O Virgin Theotokos" three times (page ${pg('Prejoice-theotokos')}), and the Creed once (page ${pg('Pcreed')}). Through the day, say the Jesus Prayer (page ${pg('Pjesus-prayer')}).</p>
    <h3>Through the year</h3>
    <p>From Pascha to the Ascension, begin every prayer with "Christ is risen" three times (page ${pg('Pchrist-is-risen')}) instead of "O Heavenly King". In Great Lent, add the Prayer of St. Ephrem (page ${pg('Pephrem')}) with prostrations.</p>
  </section>`);

  // The sixteen parts
  CATEGORIES.forEach((c, i) => {
    const list = prayersIn(c.id);
    out.push(sheet('part catpart', `${marker('C' + c.id)}<div class="partno">Part ${i + 1} of 16</div><h1>${esc(c.name)}</h1><div class="rule"></div>
      <p>${esc(c.blurb)}</p>
      <div class="plist">${list.map((p) => `<div><span>${esc(p.title)}${homeOf(p) !== c.id ? ' <i>(printed in another part)</i>' : ''}</span><b>${pg('P' + p.id)}</b></div>`).join('')}</div>
      ${qrBox(route('pray', 'library', c.id), 'Open this part in the app')}`, true));
    for (const p of list.filter((x) => homeOf(x) === c.id)) out.push(prayerHtml(p, found, spans[p.id]));
  });

  // Those I pray for, the prayer list
  const names = (title, note) => sheet('names', `<h2>${title}</h2><p class="small">${note}</p>
    <table class="namelist">${Array.from({ length: 21 }, () => '<tr><td></td><td></td></tr>').join('')}</table>`);
  out.push(sheet('part', `${marker('NAMES')}<div class="partno">Remember, O Lord</div><h1>Those I Pray For</h1><div class="rule"></div>
    <p>Orthodox Christians keep the names of the living and the departed, and name them before God each day and at the Liturgy.</p>`, true));
  out.push(names('For the living', 'Family, godparents and godchildren, friends, those who are sick or suffering, and those who have wronged me.'));
  out.push(names('For the living (continued)', 'Write first names, as they are given at baptism.'));
  out.push(names('For the departed', '"With the saints give rest, O Christ, to the souls of your servants." Write the date of their falling asleep if you know it.'));
  out.push(names('For the departed (continued)', 'Memory eternal!'));
  for (const n of [1, 2]) {
    out.push(sheet('requests', `<h2>${n === 1 ? 'My prayer list' : 'My prayer list (continued)'}</h2>
      <table class="requests"><tr><th>Date</th><th>I'm praying for</th><th>Answered</th></tr>${Array.from({ length: 15 }, () => '<tr><td></td><td></td><td></td></tr>').join('')}</table>`));
  }

  // Indexes
  const alpha = [...LIBRARY].sort((a, b) => a.title.replace(/^(The|A|An) /, '').localeCompare(b.title.replace(/^(The|A|An) /, '')));
  out.push(`<section class="index">${marker('INDEX')}<h2>Index of prayers</h2><div class="icols">
    ${alpha.map((p) => `<div><span>${esc(p.title)}</span><b>${pg('P' + p.id)}</b></div>`).join('')}</div></section>`);
  const rows = scriptureIndex();
  let last = '';
  out.push(`<section class="index">${marker('SINDEX')}<h2>Index of Scripture</h2>
    <p class="small">Every passage named in the prayers and their study notes, in the order of the Orthodox Bible.</p><div class="icols scols">
    ${rows.map((r) => { const head = r.book !== last ? `<h4>${esc(r.show)}</h4>` : ''; last = r.book; return `${head}<div><span>${esc(r.at)}</span><b>${pg('P' + r.p)}</b></div>`; }).join('')}</div></section>`);

  // Sources, journal
  out.push(sheet('sources', `${marker('SOURCES')}<h2>Sources and further reading</h2>
    <p>The prayers in this book come from the common treasury of the Orthodox Church. To pray more widely, these are good places to go:</p>
    <dl>${SOURCES.map((s) => `<dt>${esc(s.name)}</dt><dd>${esc(s.note)}<br><span class="url">${esc(s.url)}</span></dd>`).join('')}</dl>
    <div class="center">${qrBox(route('pray', 'library'), 'Scan to open the Prayer Library')}</div>`));
  out.push(sheet('part', `${marker('JOURNAL')}<div class="partno">What God is teaching me in prayer</div><h1>Journal</h1><div class="rule"></div>`, true));
  for (let i = 0; i < 6; i++) out.push(sheet('journal', `<div class="field">Date ${lines(1, 'fill')}</div>${lines(17)}`));

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${NAME} - Volume ${VOL}</title><meta name="author" content="${AUTHOR}"><style>${CSS}${PB_CSS}</style></head><body>${out.join('\n')}</body></html>`;
}

const PB_CSS = `
.pr { display: flex; flex-direction: column; break-before: page; break-after: page; font-size: 9.6pt; line-height: 1.38; position: relative; }
.pr h2 { font-size: 15pt; margin: 1pt 0 4pt; }
.pr h3 { font-size: 7.6pt; text-transform: uppercase; letter-spacing: .12em; margin: 7pt 0 1.5pt; break-after: avoid; }
.pr p { margin: 0 0 3pt; }
.pr .ptext { border: 1.2px solid #111; border-radius: 6pt; padding: 6pt 9pt; margin: 2pt 0 2pt; font-size: 10.6pt; line-height: 1.4; font-style: italic; }
.pr .ptext p { margin: 0 0 3pt; } .pr .ptext p:last-child { margin: 0; }
.pr .srefs { margin: 0; padding-left: 0.16in; font-size: 8.8pt; line-height: 1.3; } .pr .srefs li { margin-bottom: 1.5pt; }
.pr .src { font-size: 7.4pt; font-style: italic; color: #444; margin-top: 4pt; }
.pr .fillnotes { flex: 1; min-height: 0.3in; margin-top: 4pt; padding-top: 2pt;
  background: repeating-linear-gradient(to bottom, transparent 0, transparent 0.27in, #aaa 0.27in, #aaa calc(0.27in + 0.7px)); background-position: 0 0.12in; }
.pr .fillnotes .label { background: #fff; display: inline-block; padding-right: 4pt; }
.pr.tight { font-size: 9pt; line-height: 1.32; } .pr.tight .ptext { font-size: 9.9pt; line-height: 1.34; } .pr.tight .srefs { font-size: 8.3pt; }
.faith .pb { break-before: page; position: relative; }
.faith, .index { position: relative; }
.rule { width: 100%; border-collapse: collapse; font-size: 9.6pt; } .rule td { border-bottom: 1px solid #bbb; padding: 3pt 2pt; }
.rule .box { width: 14pt; } .rule .pg { width: 30pt; text-align: right; }
.catpart .plist { width: 3.9in; margin: 0 0 12pt; font-size: 9.2pt; text-align: left; }
.catpart .plist div { display: flex; justify-content: space-between; gap: 8pt; border-bottom: 1px dotted #888; padding: 2.5pt 0; }
.catpart .plist i { font-size: 7.6pt; color: #555; }
.namelist { width: 100%; border-collapse: collapse; margin-top: 6pt; } .namelist td { border-bottom: 1px solid #aaa; height: 0.3in; width: 50%; }
.namelist td:first-child { border-right: 1px solid #ddd; }
.index { break-before: page; break-after: page; }
.icols { column-count: 2; column-gap: 0.25in; font-size: 8.6pt; }
.icols div { display: flex; justify-content: space-between; gap: 6pt; border-bottom: 1px dotted #999; padding: 2pt 0; break-inside: avoid; }
.scols { font-size: 8pt; } .scols h4 { margin: 6pt 0 1pt; font-size: 8.6pt; break-after: avoid; } .scols div { padding: 1pt 0; }
.sources dt { font-weight: bold; margin-top: 8pt; } .sources dd { margin: 1pt 0 0 0.18in; } .sources .url { font-size: 8.5pt; font-style: italic; }
`;

// ---- build ------------------------------------------------------------------------------------------------------

function markerPages(pdf) {
  const text = execFileSync('pdftotext', ['-layout', pdf, '-'], { maxBuffer: 1 << 30 }).toString('utf8');
  const pages = text.split('\f');
  const found = {};
  pages.forEach((t, i) => { for (const m of t.matchAll(/@@([\w-]+)@@/g)) if (!(m[1] in found)) found[m[1]] = i + 1; });
  return { found, count: pages.length - (pages.at(-1).trim() ? 0 : 1) };
}

await mkdir('book', { recursive: true });
let chromium;
try { ({ chromium } = require('playwright')); } catch { console.log('Playwright is needed to build the PDF.'); process.exit(1); }
const browser = await chromium.launch();
const page = await browser.newPage();
const render = async (html) => {
  await writeFile(`${BASE}.html`, html);
  await page.goto(pathToFileURL(resolve(`${BASE}.html`)).href, { waitUntil: 'load' });
  await page.pdf({ path: `${BASE}.pdf`, width: '6in', height: '9in', preferCSSPageSize: true, printBackground: true });
  return markerPages(`${BASE}.pdf`);
};

// The page each marker lands on; the pages after a prayer tell how many pages it fills (a long prayer gets two
// full pages, so its notes lines reach the foot of the second). Render until the page numbers stop moving.
const order = Object.keys((await render(bookHtml(null, {}))).found);
let spans = {}, found = null, pass;
for (let i = 0; i < 6; i++) {
  pass = await render(bookHtml(found, spans));
  const next = {};
  // A prayer that runs over gets a slightly smaller type first ('t'); if it still runs over, two full pages.
  order.forEach((k, j) => {
    if (!k.startsWith('P')) return;
    const id = k.slice(1), was = spans[id] ?? 1, over = (pass.found[order[j + 1]] ?? pass.count + 1) - pass.found[k] > 1;
    next[id] = was === 2 ? 2 : over ? (was === 1 ? 't' : 2) : was;
  });
  const stable = found && JSON.stringify(found) === JSON.stringify(pass.found) && JSON.stringify(next) === JSON.stringify(spans);
  found = pass.found; spans = next;
  if (stable) break;
}
await browser.close();

const map = JSON.parse(await readFile('src/data/bookPages.json', 'utf8').catch(() => '{}'));
map[route('pray', 'library')] = [VOL, found.HOW];
for (const c of CATEGORIES) map[route('pray', 'library', c.id)] = [VOL, found['C' + c.id]];
for (const p of LIBRARY) map[route('pray', 'prayer', p.id)] = [VOL, found['P' + p.id]];
await writeFile('src/data/bookPages.json', JSON.stringify(map, null, 1) + '\n');
console.log(`Volume ${VOL}: ${pass.count} pages, ${Object.values(spans).filter((s) => s === 2).length} two-page prayers → ${BASE}.pdf`);
