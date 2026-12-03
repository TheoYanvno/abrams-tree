// Icon-style portraits of the saints, drawn in SVG: gold ground, halo, and each saint's traditional look
// (a bishop's omophorion, a monk's hood, the Theotokos' red veil with three stars, St. George's armor).
// Drawn for AbrahamsTree; no outside images. Saints without a look of their own get one from their kind of holiness.
import { saintById } from './data/saints.js';
import { category } from './lib/saints.js';
import { SAINT_PLATES } from './data/saintPlates.js';
import { plate, plateImage } from './lib/dore.js';
import { SAINT_PRINTS } from './data/saintPrints.js';
import { SAINT_ICONS } from './data/saintIcons.js';

const SKIN = { light: '#d9a777', olive: '#c48d5c', dark: '#6f4428' };
const HAIR = { white: '#ece7dc', grey: '#a39d93', brown: '#5b3a22', dark: '#2a1a12', red: '#7a3b1c' };

// type: hierarch | monk | nun | woman | martyr | warrior | prophet | deacon | royal | priest
// beard: none | short | long | full | wild ; hat: mitre | klobuk-white | klobuk-black | skufia | kamilavka | crown | shepherd | hood
const LOOK = {
  christ: { type: 'christ' },
  theotokos: { type: 'theotokos' },
  'john-baptist': { type: 'prophet', hair: 'brown', beard: 'wild' },
  stephen: { type: 'deacon', hair: 'brown', beard: 'none' },
  'mary-magdalene': { type: 'woman', veil: '#9c2a22', under: '#2d5a3c', attr: 'egg' },
  ignatius: { type: 'hierarch', hair: 'grey', beard: 'full', attr: 'gospel' },
  polycarp: { type: 'hierarch', hair: 'white', beard: 'long', attr: 'gospel' },
  anthony: { type: 'monk', hair: 'white', beard: 'long', hat: 'hood', attr: 'scroll' },
  athanasius: { type: 'hierarch', hair: 'white', beard: 'full', bald: true, attr: 'gospel' },
  nicholas: { type: 'hierarch', hair: 'white', beard: 'short', bald: true, attr: 'gospel' },
  spyridon: { type: 'hierarch', hair: 'white', beard: 'full', hat: 'shepherd', attr: 'gospel' },
  basil: { type: 'hierarch', hair: 'dark', beard: 'long', attr: 'gospel' },
  'gregory-theologian': { type: 'hierarch', hair: 'white', beard: 'full', bald: true, attr: 'gospel' },
  chrysostom: { type: 'hierarch', hair: 'brown', beard: 'short', bald: true, attr: 'gospel' },
  ephrem: { type: 'monk', hair: 'grey', beard: 'long', hat: 'hood', attr: 'scroll' },
  'mary-egypt': { type: 'ascetic', hair: 'grey', skin: 'dark' },
  george: { type: 'warrior', hair: 'brown', beard: 'none', attr: 'spear' },
  'helen-constantine': { type: 'pair', a: { type: 'royal', hair: 'brown', beard: 'short' }, b: { type: 'royal', woman: true }, attr: 'cross' },
  'moses-black': { type: 'monk', hair: 'white', beard: 'full', skin: 'dark', hat: 'hood', attr: 'scroll' },
  patrick: { type: 'hierarch', hair: 'grey', beard: 'full', robe: '#3e6b45', attr: 'cross' },
  'cyril-methodius': { type: 'pair', a: { type: 'monk', hair: 'brown', beard: 'short', hat: 'hood' }, b: { type: 'hierarch', hair: 'grey', beard: 'long' }, attr: 'scroll' },
  'vladimir-olga': { type: 'pair', a: { type: 'royal', woman: true }, b: { type: 'royal', hair: 'brown', beard: 'full' }, attr: 'cross' },
  sergius: { type: 'monk', hair: 'grey', beard: 'long', attr: 'scroll' },
  'gregory-palamas': { type: 'hierarch', hair: 'dark', beard: 'full', attr: 'gospel' },
  seraphim: { type: 'monk', hair: 'white', beard: 'full', robe: '#eae3d2', attr: 'cross' },
  herman: { type: 'monk', hair: 'grey', beard: 'long', hat: 'skufia', attr: 'scroll' },
  innocent: { type: 'hierarch', hair: 'dark', beard: 'full', hat: 'mitre', attr: 'gospel' },
  'john-kronstadt': { type: 'priest', hair: 'brown', beard: 'short', robe: '#6b3f7a', attr: 'cross' },
  nektarios: { type: 'hierarch', hair: 'white', beard: 'long', hat: 'mitre', attr: 'gospel' },
  elizabeth: { type: 'nun', habit: '#d9d6cf', attr: 'cross' },
  raphael: { type: 'hierarch', hair: 'dark', beard: 'full', hat: 'klobuk-black', attr: 'gospel' },
  tikhon: { type: 'hierarch', hair: 'grey', beard: 'short', hat: 'klobuk-white', attr: 'gospel' },
  'john-maximovitch': { type: 'hierarch', hair: 'dark', beard: 'short', hat: 'mitre', robe: '#2b2b33', attr: 'gospel' },
  silouan: { type: 'monk', hair: 'grey', beard: 'full', hat: 'skufia', attr: 'scroll' },
  'luke-crimea': { type: 'hierarch', hair: 'white', beard: 'full', hat: 'klobuk-white', glasses: true, attr: 'gospel' },
  paisios: { type: 'monk', hair: 'grey', beard: 'long', hat: 'skufia', attr: 'scroll' },
  porphyrios: { type: 'monk', hair: 'white', beard: 'long', hat: 'skufia', attr: 'scroll' },
  matrona: { type: 'nun', habit: '#3a2a2a', blind: true, attr: 'none' },
};

function Face({ x, y, s = 1, look }) {
  const skin = SKIN[look.skin] || SKIN.light;
  const hair = HAIR[look.hair] || HAIR.brown;
  const k = (v) => v * s;
  const cx = x, cy = y;
  return (
    <g>
      {!look.bald && look.hat !== 'hood' && <ellipse cx={cx} cy={cy - k(2)} rx={k(13.5)} ry={k(15)} fill={hair} />}
      <ellipse cx={cx} cy={cy} rx={k(10.5)} ry={k(13)} fill={skin} />
      {look.bald && <path d={`M${cx - k(10)} ${cy - k(2)} q${k(-2)} ${k(-8)} ${k(2)} ${k(-11)} M${cx + k(10)} ${cy - k(2)} q${k(2)} ${k(-8)} ${k(-2)} ${k(-11)}`} stroke={hair} strokeWidth={k(3)} fill="none" />}
      {/* brows, eyes, nose, mouth: the long nose and large eyes of icon painting */}
      <path d={`M${cx - k(7)} ${cy - k(4)} q${k(3)} ${k(-2.2)} ${k(6)} 0 M${cx + k(1)} ${cy - k(4)} q${k(3)} ${k(-2.2)} ${k(6)} 0`} stroke="#3a2214" strokeWidth={k(1.1)} fill="none" />
      {look.blind
        ? <path d={`M${cx - k(6.5)} ${cy - k(0.5)} q${k(2.5)} ${k(1.5)} ${k(5)} 0 M${cx + k(1.5)} ${cy - k(0.5)} q${k(2.5)} ${k(1.5)} ${k(5)} 0`} stroke="#3a2214" strokeWidth={k(1)} fill="none" />
        : <><ellipse cx={cx - k(4)} cy={cy - k(0.6)} rx={k(2.2)} ry={k(1.3)} fill="#2a170d" /><ellipse cx={cx + k(4)} cy={cy - k(0.6)} rx={k(2.2)} ry={k(1.3)} fill="#2a170d" /></>}
      {look.glasses && <g stroke="#2a1a12" strokeWidth={k(0.9)} fill="none"><circle cx={cx - k(4)} cy={cy - k(0.6)} r={k(3.4)} /><circle cx={cx + k(4)} cy={cy - k(0.6)} r={k(3.4)} /><path d={`M${cx - k(0.6)} ${cy - k(0.8)} h${k(1.2)}`} /></g>}
      <path d={`M${cx} ${cy - k(3)} v${k(7)} l${k(-1.6)} ${k(0.6)}`} stroke="#8a5a36" strokeWidth={k(1)} fill="none" />
      <path d={`M${cx - k(2.6)} ${cy + k(7.5)} q${k(2.6)} ${k(1.4)} ${k(5.2)} 0`} stroke="#8c3a2a" strokeWidth={k(1.2)} fill="none" />
      {beard(look.beard, cx, cy, k, hair)}
    </g>
  );
}

function beard(kind, cx, cy, k, hair) {
  if (!kind || kind === 'none') return null;
  const len = { short: 8, full: 13, long: 22, wild: 18 }[kind];
  const w = kind === 'full' || kind === 'wild' ? 11 : 9;
  return (
    <path d={`M${cx - k(w)} ${cy + k(2)} q${k(1)} ${k(len * 0.7)} ${k(w)} ${k(len)} q${k(w - 1)} ${k(-len * 0.3)} ${k(w)} ${k(-len)} q${k(-3)} ${k(4)} ${k(-w + 4)} ${k(4)} q${k(-4)} ${k(-1.5)} ${k(-8)} 0 q${k(-4)} 0 ${k(-w + 4)} ${k(-4)}z`}
      fill={hair} stroke="rgba(0,0,0,.18)" strokeWidth={k(0.6)} />
  );
}

function Hat({ x, y, s = 1, look }) {
  const k = (v) => v * s;
  switch (look.hat) {
    case 'mitre':
      return <g><path d={`M${x - k(12)} ${y - k(8)} q0 ${k(-14)} ${k(12)} ${k(-16)} q${k(12)} ${k(2)} ${k(12)} ${k(16)}z`} fill="#c99a36" stroke="#7d5a1c" strokeWidth={k(0.8)} /><path d={`M${x - k(12)} ${y - k(9)} h${k(24)}`} stroke="#9c2a22" strokeWidth={k(2)} /><path d={`M${x} ${y - k(28)} v${k(-5)} M${x - k(2)} ${y - k(30.5)} h${k(4)}`} stroke="#7d5a1c" strokeWidth={k(1)} /><circle cx={x} cy={y - k(16)} r={k(2.2)} fill="#9c2a22" /></g>;
    case 'klobuk-white':
    case 'klobuk-black': {
      const c = look.hat === 'klobuk-white' ? '#f1ede4' : '#1e1a1a';
      return <g><path d={`M${x - k(12)} ${y - k(8)} q0 ${k(-12)} ${k(12)} ${k(-12)} q${k(12)} 0 ${k(12)} ${k(12)}z`} fill={c} stroke="#555" strokeWidth={k(0.5)} /><path d={`M${x} ${y - k(22)} v${k(-5)} M${x - k(2)} ${y - k(24.5)} h${k(4)}`} stroke="#c99a36" strokeWidth={k(1)} /></g>;
    }
    case 'skufia':
      return <path d={`M${x - k(11)} ${y - k(7)} q0 ${k(-10)} ${k(11)} ${k(-10)} q${k(11)} 0 ${k(11)} ${k(10)}z`} fill="#1e1a1a" />;
    case 'shepherd':
      return <g><path d={`M${x - k(13)} ${y - k(8)} L${x} ${y - k(30)} L${x + k(13)} ${y - k(8)}z`} fill="#b48a4a" stroke="#6e5126" strokeWidth={k(0.8)} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${x - k(13 - i * 3)} ${y - k(8 + i * 5.5)} h${k(26 - i * 6)}`} stroke="#6e5126" strokeWidth={k(0.6)} />)}</g>;
    case 'hood':
      return <path d={`M${x - k(16)} ${y + k(16)} q${k(-3)} ${k(-34)} ${k(16)} ${k(-34)} q${k(19)} 0 ${k(16)} ${k(34)} q${k(-4)} ${k(-26)} ${k(-16)} ${k(-26)} q${k(-12)} 0 ${k(-16)} ${k(26)}z`} fill="#2a2020" />;
    case 'crown':
      return <path d={`M${x - k(11)} ${y - k(10)} l${k(2)} ${k(-9)} l${k(4)} ${k(5)} l${k(5)} ${k(-8)} l${k(5)} ${k(8)} l${k(4)} ${k(-5)} l${k(2)} ${k(9)}z`} fill="#d9b45e" stroke="#7d5a1c" strokeWidth={k(0.7)} />;
    default: return null;
  }
}

function Attr({ kind, x, y, s = 1 }) {
  const k = (v) => v * s;
  switch (kind) {
    case 'gospel':
      return <g><rect x={x - k(9)} y={y - k(11)} width={k(18)} height={k(22)} rx={k(1.5)} fill="#9c2a22" stroke="#d9b45e" strokeWidth={k(1.4)} /><path d={`M${x} ${y - k(7)} v${k(14)} M${x - k(5)} ${y - k(2)} h${k(10)}`} stroke="#e8c96c" strokeWidth={k(1.6)} />{[[-6, -8], [6, -8], [-6, 8], [6, 8]].map(([a, b]) => <circle key={`${a}${b}`} cx={x + k(a)} cy={y + k(b)} r={k(1)} fill="#e8c96c" />)}</g>;
    case 'scroll':
      return <g><rect x={x - k(5)} y={y - k(13)} width={k(10)} height={k(26)} fill="#efe3c3" stroke="#8a6a3a" strokeWidth={k(0.7)} /><ellipse cx={x} cy={y - k(13)} rx={k(5.5)} ry={k(1.8)} fill="#d8c79f" stroke="#8a6a3a" strokeWidth={k(0.6)} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x - k(3)} ${y - k(8 - i * 4)} h${k(6)}`} stroke="#6a4a2a" strokeWidth={k(0.5)} />)}</g>;
    case 'cross':
      return <path d={`M${x} ${y - k(14)} v${k(28)} M${x - k(7)} ${y - k(6)} h${k(14)} M${x - k(4)} ${y - k(10)} h${k(8)} M${x - k(5)} ${y + k(5)} l${k(10)} ${k(-3)}`} stroke="#e8c96c" strokeWidth={k(2.4)} strokeLinecap="round" />;
    case 'egg':
      return <ellipse cx={x} cy={y} rx={k(5)} ry={k(6.5)} fill="#b3261e" stroke="#6b120c" strokeWidth={k(0.6)} />;
    case 'spear':
      return <g><path d={`M${x + k(14)} ${y - k(46)} L${x - k(8)} ${y + k(30)}`} stroke="#6b4a2a" strokeWidth={k(2)} /><path d={`M${x + k(14)} ${y - k(46)} l${k(-3)} ${k(8)} l${k(5)} ${k(1)}z`} fill="#c9c9c9" /></g>;
    default: return null;
  }
}

/** One figure: robes from the shoulders down, then face, hat and what they hold. cx is the center, top the head. */
function Figure({ cx, top, s = 1, look, attr }) {
  const k = (v) => v * s;
  const hy = top + k(26);
  const robe = look.robe || { hierarch: '#8e2b22', monk: '#3a2b26', priest: '#6b3f7a', deacon: '#c9b27a', royal: '#7a2a5a', warrior: '#9c2a22', prophet: '#6e5634', martyr: '#9c2a22', ascetic: '#6e4f33', apostle: '#2f5e9e' }[look.type] || '#8e2b22';
  const body = `M${cx - k(34)} ${top + k(130)} q${k(2)} ${k(-62)} ${k(14)} ${k(-80)} q${k(20)} ${k(-12)} ${k(40)} 0 q${k(12)} ${k(18)} ${k(14)} ${k(80)}z`;
  const parts = [];
  if (look.type === 'woman' || look.type === 'nun' || (look.type === 'royal' && look.woman)) {
    const veil = look.veil || look.habit || (look.woman ? '#5a1d4a' : '#2a2020');
    parts.push(<path key="body" d={body} fill={look.under || (look.type === 'nun' ? look.habit : '#3b2a4a')} />);
    parts.push(<path key="veil" d={`M${cx - k(30)} ${top + k(130)} q${k(-2)} ${k(-70)} ${k(8)} ${k(-92)} q${k(4)} ${k(-26)} ${k(22)} ${k(-26)} q${k(18)} 0 ${k(22)} ${k(26)} q${k(10)} ${k(22)} ${k(8)} ${k(92)}z`} fill={veil} />);
    parts.push(<Face key="face" x={cx} y={hy} s={s} look={{ ...look, beard: 'none', bald: true, hair: 'dark' }} />);
    if (look.type === 'royal') parts.push(<Hat key="hat" x={cx} y={hy} s={s} look={{ hat: 'crown' }} />);
  } else if (look.type === 'ascetic') {
    parts.push(<path key="body" d={body} fill={robe} />);
    parts.push(<Face key="face" x={cx} y={hy} s={s} look={{ ...look, beard: 'none' }} />);
    parts.push(<path key="hair" d={`M${cx - k(13)} ${hy - k(4)} q${k(-4)} ${k(26)} ${k(-2)} ${k(40)} M${cx + k(13)} ${hy - k(4)} q${k(4)} ${k(26)} ${k(2)} ${k(40)}`} stroke={HAIR[look.hair]} strokeWidth={k(5)} fill="none" strokeLinecap="round" />);
  } else {
    parts.push(<path key="body" d={body} fill={robe} />);
    if (look.type === 'hierarch') {
      parts.push(<path key="omo" d={`M${cx - k(22)} ${top + k(52)} q${k(22)} ${k(22)} ${k(44)} 0 l${k(-4)} ${k(10)} q${k(-18)} ${k(18)} ${k(-36)} 0z M${cx - k(5)} ${top + k(66)} h${k(10)} v${k(64)} h${k(-10)}z`} fill="#f1ede4" stroke="#bdb5a3" strokeWidth={k(0.5)} />);
      for (const [dx, dy] of [[-14, 59], [14, 59], [0, 82], [0, 104]]) parts.push(<path key={`c${dx}${dy}`} d={`M${cx + k(dx)} ${top + k(dy - 3.5)} v${k(7)} M${cx + k(dx - 3)} ${top + k(dy)} h${k(6)}`} stroke="#1e1a1a" strokeWidth={k(1.6)} />);
    }
    if (look.type === 'deacon') parts.push(<path key="orarion" d={`M${cx - k(14)} ${top + k(50)} L${cx + k(22)} ${top + k(130)} h${k(8)} L${cx - k(8)} ${top + k(48)}z`} fill="#9c2a22" />);
    if (look.type === 'warrior') {
      parts.push(<path key="armor" d={`M${cx - k(18)} ${top + k(52)} q${k(18)} ${k(-6)} ${k(36)} 0 v${k(46)} q${k(-18)} ${k(8)} ${k(-36)} 0z`} fill="#b9a074" stroke="#6e5634" strokeWidth={k(0.8)} />);
      parts.push(<path key="cloak" d={`M${cx + k(14)} ${top + k(50)} q${k(18)} ${k(30)} ${k(20)} ${k(80)} h${k(-14)} q${k(-2)} ${k(-50)} ${k(-14)} ${k(-74)}z`} fill="#b3261e" />);
    }
    if (look.type === 'apostle') parts.push(<path key="mantle" d={`M${cx - k(34)} ${top + k(130)} q${k(4)} ${k(-50)} ${k(24)} ${k(-74)} q${k(14)} ${k(30)} ${k(6)} ${k(74)}z M${cx + k(14)} ${top + k(52)} q${k(16)} ${k(30)} ${k(20)} ${k(78)} h${k(-12)}z`} fill="#9c2a22" />);
    if (look.type === 'martyr') parts.push(<path key="cloak" d={`M${cx + k(10)} ${top + k(50)} q${k(22)} ${k(30)} ${k(24)} ${k(80)} h${k(-16)} q${k(-2)} ${k(-50)} ${k(-8)} ${k(-74)}z`} fill="#6e1814" />);
    if (look.type === 'prophet') parts.push(<path key="mantle" d={`M${cx - k(34)} ${top + k(130)} q${k(4)} ${k(-50)} ${k(24)} ${k(-74)} q${k(14)} ${k(30)} ${k(6)} ${k(74)}z`} fill="#3f6b48" />);
    if (look.type === 'royal') parts.push(<path key="loros" d={`M${cx - k(6)} ${top + k(52)} h${k(12)} v${k(78)} h${k(-12)}z`} fill="#d9b45e" />);
    if (look.type === 'priest') parts.push(<path key="cross" d={`M${cx} ${top + k(62)} v${k(14)} M${cx - k(5)} ${top + k(67)} h${k(10)}`} stroke="#e8c96c" strokeWidth={k(2)} />);
    if (/^klobuk/.test(look.hat || '')) parts.push(<path key="veil" d={`M${cx - k(14)} ${hy - k(10)} q${k(-5)} ${k(24)} ${k(-3)} ${k(42)} h${k(34)} q${k(2)} ${k(-18)} ${k(-3)} ${k(-42)}z`} fill={look.hat === 'klobuk-white' ? '#f1ede4' : '#1e1a1a'} />);
    parts.push(<Face key="face" x={cx} y={hy} s={s} look={look} />);
    parts.push(<Hat key="hat" x={cx} y={hy} s={s} look={look} />);
    if (look.type === 'priest') parts.push(<path key="kam" d={`M${cx - k(11)} ${hy - k(8)} h${k(22)} v${k(-9)} h${k(-22)}z`} fill="#5a2f6a" />);
  }
  const a = attr ?? look.attr;
  if (a && a !== 'none') parts.push(<Attr key="attr" kind={a} x={cx + (a === 'spear' ? k(10) : 0)} y={top + k(88)} s={s} />);
  // hands holding the attribute
  if (a && a !== 'none' && a !== 'spear') parts.push(<g key="hands" fill={SKIN[look.skin] || SKIN.light}><ellipse cx={cx - k(9)} cy={top + k(96)} rx={k(4)} ry={k(3)} /><ellipse cx={cx + k(9)} cy={top + k(96)} rx={k(4)} ry={k(3)} /></g>);
  return <g>{parts}</g>;
}

function Christ() {
  return (
    <g>
      <circle cx="60" cy="48" r="30" fill="#f3d37a" stroke="#9c7631" strokeWidth="1.2" />
      <path d="M57 18h6v20h-6zM30 45h22v6H30zM68 45h22v6H68z" fill="#b3261e" opacity=".85" />
      <text x="22" y="30" fontSize="10" fontFamily="Georgia, serif" fill="#7d1d18" fontWeight="700">IC</text>
      <text x="86" y="30" fontSize="10" fontFamily="Georgia, serif" fill="#7d1d18" fontWeight="700">XC</text>
      <path d="M26 150q2-60 14-80q20-12 40 0q12 20 14 80z" fill="#8e2b22" />
      <path d="M26 150q2-58 16-80q10 8 12 30q-4 24-6 50z M80 70q12 20 14 80h-14q-2-40 0-80z" fill="#21406b" />
      <path d="M55 72h10l-2 78h-6z" fill="#d9b45e" opacity=".8" />
      <Face x={60} y={50} look={{ skin: 'light', hair: 'brown', beard: 'full' }} />
      <path d="M48 44q-3 12-1 22M72 44q3 12 1 22" stroke="#5b3a22" strokeWidth="5" fill="none" strokeLinecap="round" />
      <Attr kind="gospel" x={76} y={104} s={1.15} />
      <g fill="#d9a777"><ellipse cx="68" cy="114" rx="4.5" ry="3.2" /><path d="M40 112v-10q0-3 2.4-3t2.4 3v10zM45 112v-12q0-3 2.4-3t2.4 3v12z" /><ellipse cx="45" cy="114" rx="6" ry="4.5" /></g>
    </g>
  );
}

function Theotokos() {
  return (
    <g>
      <path d="M26 150 q-2 -70 8 -92 q4 -28 26 -28 q22 0 26 28 q10 22 8 92z" fill="#8e1f1a" />
      <path d="M44 150 q2 -50 16 -62 q14 12 16 62z" fill="#21406b" />
      <path d="M48 56 q12 -8 24 0 v8 h-24z" fill="#21406b" />
      <Face x={60} y={58} look={{ skin: 'light', beard: 'none', bald: true, hair: 'dark' }} />
      <path d="M26 150 q-2 -70 8 -92 q4 -28 26 -28 q22 0 26 28 q10 22 8 92 q-6 -60 -14 -76 q-6 -20 -20 -20 q-14 0 -20 20 q-8 16 -14 76z" fill="#8e1f1a" />
      {[[42, 40], [78, 40], [60, 100]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y - 4} v8 M${x - 4} ${y} h8 M${x - 2.8} ${y - 2.8} l5.6 5.6 M${x + 2.8} ${y - 2.8} l-5.6 5.6`} stroke="#e8c96c" strokeWidth="1.2" />)}
      <path d="M26 150 q8 -4 34 -4 q26 0 34 4" stroke="#d9b45e" strokeWidth="2" fill="none" />
    </g>
  );
}

const pick = (id, list) => list[[...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7) % list.length];

/** A look for any saint from the data: their kind of holiness and whether the saint is a man or a woman. */
export function lookFor(id) {
  if (LOOK[id]) return LOOK[id];
  const s = saintById(id);
  if (!s) return { type: 'monk', hair: 'grey', beard: 'full', attr: 'cross' };
  const one = (sex, salt) => {
    const k = `${id}${salt}`;
    const cat = category(s);
    if (sex === 'f') {
      if (cat === 'Monastics') return { type: 'nun', habit: pick(k, ['#2a2020', '#3a2a2a', '#4a3a30']), attr: pick(k, ['cross', 'scroll']) };
      if (/Queen|Empress|Princess|Grand Duchess/.test(s.kind)) return { type: 'royal', woman: true };
      return { type: 'woman', veil: cat === 'Martyrs' ? '#9c2a22' : pick(k, ['#7a2a5a', '#3f5a7a', '#5a3a6a', '#8e4a2a']), under: pick(k, ['#2d5a3c', '#3b2a4a', '#21406b']), attr: cat === 'Martyrs' ? 'cross' : 'none' };
    }
    const hair = pick(k, ['white', 'grey', 'brown', 'dark']);
    const beard = pick(`${k}b`, ['short', 'full', 'long']);
    if (/King|Emperor|Prince|Tsar/.test(s.kind)) return { type: 'royal', hair: 'brown', beard: 'short', attr: 'cross' };
    if (cat === 'Holy Hierarchs' || /Hieromartyr|Bishop/.test(s.kind)) return { type: 'hierarch', hair, beard, attr: 'gospel' };
    if (cat === 'Monastics') return { type: 'monk', hair, beard, hat: pick(`${k}h`, [undefined, 'hood', 'skufia']), attr: 'scroll' };
    if (cat === 'Apostles') return { type: 'apostle', hair, beard, attr: pick(`${k}a`, ['scroll', 'gospel']) };
    if (cat === 'Prophets') return { type: 'prophet', hair: pick(k, ['white', 'grey']), beard: 'long', attr: 'scroll' };
    if (cat === 'Martyrs') return { type: 'martyr', hair: pick(k, ['brown', 'dark']), beard: pick(`${k}b`, ['none', 'short']), attr: 'cross' };
    if (/Priest|Archpriest/.test(s.kind)) return { type: 'priest', hair, beard: 'full', attr: 'cross' };
    if (/Fool/.test(s.kind)) return { type: 'ascetic', hair: 'grey' };
    return { type: 'apostle', hair, beard, attr: 'scroll' };
  };
  const sex = s.sex || 'm';
  return sex.length === 2 ? { type: 'pair', a: one(sex[0], 'a'), b: one(sex[1], 'b'), attr: 'cross' } : one(sex, '');
}

/** The Doré engraving of a saint who appears in the Bible, or null. */
export const saintPlate = (id) => (SAINT_PLATES[id] ? plate(SAINT_PLATES[id]) : null);

/** Jacques Callot's etching of a saint, as { title, src }, or null. */
export const saintPrint = (id) => (SAINT_PRINTS[id] ? { title: SAINT_PRINTS[id], src: `saints/${id}.webp` } : null);

/**
 * The picture of one saint: Jacques Callot's etching where there is one, then a classic icon or old painting, then
 * Doré's engraving where the saint is in
 * a Bible scene, otherwise a portrait drawn in the same ink-and-paper manner. `id` is the saint's id in
 * src/data/saints.js.
 */
export default function SaintIcon({ id, label, className = 'saint-icon' }) {
  const c = saintPrint(id);
  if (c) {
    return <img className={`${className} engraving callot`} src={c.src} alt={label ? `${label}: ${c.title}, etching by Jacques Callot` : ''} title={`${c.title}, Jacques Callot`} loading="lazy" />;
  }
  const ic = SAINT_ICONS[id];
  if (ic) {
    const by = [ic.artist, ic.date].filter(Boolean).join(', ') || 'public domain';
    return <img className={`${className} engraving icon-art`} src={`saints/${id}.webp`} alt={label ? `${label}: icon (${by})` : ''} title={by} loading="lazy" />;
  }
  const p = saintPlate(id);
  if (p) {
    return <img className={`${className} engraving`} src={plateImage(p)} alt={label ? `${label}: ${p.title}, engraving by Gustave Doré` : ''} title={`${p.title}, Gustave Doré`} loading="lazy" />;
  }
  const look = lookFor(id);
  return (
    <svg className={`${className} drawn`} viewBox="0 0 120 150" role="img" aria-label={label ? `Drawing of ${label}` : undefined} aria-hidden={label ? undefined : true}>
      <defs>
        <radialGradient id="paper" cx="50%" cy="35%" r="80%"><stop offset="0" stopColor="#f4ead2" /><stop offset=".7" stopColor="#e6d6b0" /><stop offset="1" stopColor="#cdb685" /></radialGradient>
        <pattern id="hatch" patternUnits="userSpaceOnUse" width="2.4" height="2.4" patternTransform="rotate(35)"><path d="M0 0v2.4" stroke="#2a1d10" strokeWidth=".45" /></pattern>
        <pattern id="hatch2" patternUnits="userSpaceOnUse" width="3" height="3" patternTransform="rotate(-50)"><path d="M0 0v3" stroke="#2a1d10" strokeWidth=".35" /></pattern>
      </defs>
      <rect width="120" height="150" fill="url(#paper)" />
      <rect width="120" height="150" fill="url(#hatch2)" opacity=".18" />
      <g className="ink">
        {look.type === 'pair' ? (
          <>
            <circle cx="36" cy="46" r="20" fill="none" stroke="#3a2a18" strokeWidth=".8" strokeDasharray="1.5 1.2" />
            <circle cx="84" cy="46" r="20" fill="none" stroke="#3a2a18" strokeWidth=".8" strokeDasharray="1.5 1.2" />
            <Figure cx={36} top={22} s={0.78} look={look.a} attr={look.attr} />
            <Figure cx={84} top={22} s={0.78} look={look.b} attr="none" />
          </>
        ) : look.type === 'christ' ? (
          <Christ />
        ) : look.type === 'theotokos' ? (
          <><circle cx="60" cy="52" r="30" fill="none" stroke="#3a2a18" strokeWidth=".8" strokeDasharray="1.5 1.2" /><Theotokos /></>
        ) : (
          <><circle cx="60" cy="40" r="27" fill="none" stroke="#3a2a18" strokeWidth=".8" strokeDasharray="1.5 1.2" /><Figure cx={60} top={14} look={look} /></>
        )}
      </g>
      <rect width="120" height="150" fill="url(#hatch)" opacity=".28" style={{ mixBlendMode: 'multiply' }} />
      <rect x="3" y="3" width="114" height="144" fill="none" stroke="#3a2a18" strokeWidth="1.4" />
      <rect x="6" y="6" width="108" height="138" fill="none" stroke="#3a2a18" strokeWidth=".5" />
    </svg>
  );
}
