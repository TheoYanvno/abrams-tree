// The page style shared by every volume of the AbrahamsTree Study Bible: 6 x 9, mirrored margins for KDP.
export const CSS = `
@page { size: 6in 9in; margin: 0.6in 0.5in 0.7in 0.75in;
  @bottom-center { content: counter(page); font-family: 'TeX Gyre Pagella', Georgia, serif; font-size: 8.5pt; } }
@page :left { margin-left: 0.5in; margin-right: 0.75in; }
@page plain { @bottom-center { content: none; } }
/* pages of Scripture: the page number moves to the top outer corner, and three lines for notes sit at the foot */
@page scripture { margin-bottom: 1.2in; @bottom-center { content: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='456' height='70' viewBox='0 0 456 70'><text x='0' y='9' font-size='7' font-family='Georgia, serif' letter-spacing='1.2' fill='%23555'>NOTES</text><line x1='0' y1='30' x2='456' y2='30' stroke='%23999' stroke-width='0.7'/><line x1='0' y1='49' x2='456' y2='49' stroke='%23999' stroke-width='0.7'/><line x1='0' y1='68' x2='456' y2='68' stroke='%23999' stroke-width='0.7'/></svg>"); vertical-align: top; padding-top: 0.1in; } }
@page scripture:left { @top-left { content: counter(page); font-family: 'TeX Gyre Pagella', Georgia, serif; font-size: 8.5pt; vertical-align: bottom; padding-bottom: 0.2in; } }
@page scripture:right { @top-right { content: counter(page); font-family: 'TeX Gyre Pagella', Georgia, serif; font-size: 8.5pt; vertical-align: bottom; padding-bottom: 0.2in; } }
* { box-sizing: border-box; }
html, body { margin: 0; }
body { font-family: 'TeX Gyre Pagella', 'Palatino Linotype', Georgia, serif; color: #111; font-size: 10pt; line-height: 1.38; }
.sheet { height: 7.7in; overflow: hidden; break-after: page; position: relative; }
.sheet.plain { page: plain; }
.mk { position: absolute; left: 0; top: 0; font-size: 1px; color: #fff; }
h1 { font-size: 30pt; margin: 0; line-height: 1.1; }
h2 { font-size: 16pt; margin: 0 0 6pt; line-height: 1.15; }
h3 { font-size: 11pt; margin: 10pt 0 3pt; }
p { margin: 0 0 6pt; }
.small { font-size: 8.5pt; } .center { text-align: center; }
.title, .part { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.title h1 { font-size: 40pt; } .cross { font-size: 30pt; margin-bottom: 10pt; } .sub { font-size: 16pt; font-style: italic; margin-top: 4pt; }
.rule { width: 1.6in; border-top: 1.5px solid #111; margin: 14pt auto; }
.vol { font-size: 15pt; letter-spacing: .2em; text-transform: uppercase; } .range { font-size: 11pt; margin-top: 4pt; }
.tag { max-width: 3.6in; margin-top: 18pt; } .author { margin-top: 40pt; font-size: 13pt; letter-spacing: .14em; text-transform: uppercase; }
.bottom { position: absolute; bottom: 0; left: 0; right: 0; }
.partno { text-transform: uppercase; letter-spacing: .18em; font-size: 9pt; margin-bottom: 8pt; } .part p { max-width: 3.8in; margin-bottom: 14pt; }
.kicker, .label { text-transform: uppercase; letter-spacing: .12em; font-size: 7.5pt; color: #444; }
.label { font-weight: bold; margin-bottom: 3pt; }
.head { display: flex; justify-content: space-between; align-items: flex-start; gap: 10pt; margin-bottom: 4pt; }
.qrbox { display: inline-flex; flex-direction: column; align-items: center; gap: 2pt; font-size: 6.5pt; color: #333; text-align: center; max-width: 0.95in; }
.qr { display: block; }
.days { width: 100%; border-collapse: collapse; margin: 2pt 0 8pt; font-size: 9.5pt; }
.days td { border-bottom: 1px solid #aaa; padding: 4.5pt 2pt; vertical-align: top; }
.days .box { width: 14pt; font-size: 11pt; line-height: 1; } .days .dn { width: 42pt; font-weight: bold; white-space: nowrap; } .days .dt { width: 32pt; color: #888; text-align: right; }
.intros { font-size: 8.4pt; line-height: 1.3; margin-bottom: 7pt; }
.wleft { display: flex; flex-direction: column; }
.lesson { margin: 0 0 6pt; font-size: 8.8pt; line-height: 1.3; } .lesson h3 { font-size: 11pt; margin: 0 0 2pt; } .lesson p { margin: 0; } .lesson .ref { font-style: italic; color: #444; white-space: nowrap; }
.wleft .quote { margin-bottom: 5pt; } .wleft .quote p { font-size: 9.6pt; }
.life { font-size: 8.3pt; line-height: 1.3; margin-bottom: 6pt; } .life p { margin: 0; }
.wleft .fact { margin-bottom: 6pt; font-size: 8.3pt; line-height: 1.3; }
.plan .days { margin: 1pt 0 3pt; font-size: 9pt; } .plan .days td { padding: 2.6pt 2pt; } .plan .each { font-size: 7.6pt; font-style: italic; color: #444; margin: 0; }
.wnotes { display: flex; flex-direction: column; } .wnotes h2 { margin-bottom: 8pt; } .wnotes .label { margin-top: 8pt; } .wnotes .nlines .line { height: 0.3in; }
.wnotes .grow { flex: 1; overflow: hidden; }
.talk { border: 1.2px solid #111; border-radius: 6pt; padding: 6pt 8pt; font-size: 8.8pt; line-height: 1.35; margin-bottom: 2pt; } .talk .small { font-size: 7.6pt; font-style: italic; color: #444; margin: 0 0 3pt; } .talk ol { margin: 0; padding-left: 14pt; } .talk li { margin-bottom: 3pt; } .intros p { margin: 0 0 2.5pt; }
.fact { border: 1.2px solid #111; border-radius: 6pt; padding: 6pt 8pt; font-size: 8.6pt; line-height: 1.33; overflow: hidden; }
.fact p { margin: 0; }
.fact figure { float: right; width: 1.25in; margin: 0 0 2pt 7pt; text-align: center; }
.fact img { width: 100%; height: auto; max-height: 1.6in; object-fit: contain; display: block; }
.plate { break-inside: avoid; margin: 5pt 0 6pt; text-align: center; }
.plate img { width: 100%; height: auto; display: block; border: 0.5px solid #333; }
.plate figcaption { font-size: 6.6pt; font-style: italic; line-height: 1.2; margin-top: 2pt; text-indent: 0; text-align: center; hyphens: none; }
.plate figcaption span { font-style: normal; color: #444; }
.fact figcaption { font-size: 6.5pt; font-style: italic; color: #444; margin-top: 2pt; }
.wright { display: flex; flex-direction: column; }
.quote { border-left: 2.5px solid #111; padding: 2pt 0 2pt 9pt; margin-bottom: 9pt; }
.quote p { font-style: italic; font-size: 10.5pt; margin: 0 0 3pt; } .quote cite { font-style: normal; font-size: 8pt; }
.memory { border: 1.2px solid #111; border-radius: 6pt; padding: 6pt 8pt; margin-bottom: 8pt; font-size: 8.6pt; }
.memory h4 { margin: 0 0 3pt; font-size: 10.5pt; } .memory .ptext { margin: 0 0 4pt; line-height: 1.32; }
.memory .step { font-style: italic; margin: 0 0 3pt; } .ticks { display: flex; justify-content: space-between; font-size: 8pt; }
.notes { flex: 1; overflow: hidden; }
.wmap { flex: 1; min-height: 0; display: flex; flex-direction: column; } .wmap .mapbox { flex: 1; min-height: 1.6in; margin-bottom: 4pt; } .wmap .map { width: 100%; height: 100%; } .wmap .mapbox { position: relative; } .wmap .inset { position: absolute; width: 38%; height: auto; border: 1px solid #000; background: #fff; } .inset.tl { top: 5pt; left: 5pt; } .inset.tr { top: 5pt; right: 5pt; } .inset.bl { bottom: 5pt; left: 5pt; } .inset.br { bottom: 5pt; right: 5pt; }
.wmap .places { font-size: 7.8pt; line-height: 1.25; } .wmap .key { font-size: 7pt; font-style: italic; color: #555; margin: 2pt 0 0; } .nlines .line { height: 0.27in; }
.filler .nlines .line { height: 0.32in; }
.line { border-bottom: 1px solid #aaa; height: 0.3in; }
.fill { display: inline-block; border-bottom: 1px solid #333; width: 2.4in; height: 1em; }
.field { margin: 10pt 0; } .how li { margin-bottom: 5pt; }
.toc div { display: flex; justify-content: space-between; border-bottom: 1px dotted #888; padding: 3.5pt 0; font-size: 9.5pt; }
blockquote { margin: 12pt 0; padding: 3pt 0 3pt 10pt; border-left: 2.5px solid #111; font-style: italic; }
blockquote cite { display: block; font-style: normal; font-size: 8.5pt; margin-top: 3pt; }
.requests { width: 100%; border-collapse: collapse; } .requests th { text-align: left; font-size: 8.5pt; border-bottom: 1.5px solid #111; padding: 3pt; }
.requests td { border-bottom: 1px solid #aaa; height: 0.36in; } .requests td:first-child, .requests td:last-child { width: 0.7in; }
.week7 { display: grid; grid-template-columns: 1fr 1fr; gap: 5pt; margin: 8pt 0; }
.week7 div { border: 1px solid #333; border-radius: 6pt; padding: 5pt 7pt; display: grid; gap: 1pt; font-size: 9pt; }
.week7 .rest { grid-column: 1 / -1; border-width: 2px; text-align: center; } .week7 i { font-size: 7.5pt; color: #444; }
.total { font-size: 10.5pt; margin-top: 8pt; } .gt { font-size: 9pt; }
.lives { width: 100%; border-collapse: collapse; font-size: 9pt; } .lives td { border-bottom: 1px solid #bbb; padding: 3pt 2pt; }
.chart { width: 100%; height: auto; font-family: inherit; }
.chart .nm { font-size: 9px; text-anchor: end; } .chart .yrs { font-size: 7.5px; text-anchor: middle; } .chart .yrs2 { font-size: 7.5px; }
.chart .band { font-size: 8px; text-anchor: middle; } .chart .tick { font-size: 8px; text-anchor: middle; }
.mapbox { border: 1px solid #333; margin-bottom: 6pt; line-height: 0; overflow: hidden; } .map { width: 100%; height: auto; display: block; }
.places { font-size: 8.2pt; padding-left: 15pt; margin: 0; } .places li { margin-bottom: 1.5pt; }
/* the Bible text */
.reading { break-after: page; page: scripture; }
.faith { break-after: page; font-size: 9.6pt; line-height: 1.4; }
.faith h2 { font-size: 13pt; margin: 12pt 0 5pt; break-after: avoid; border-bottom: 1px solid #111; padding-bottom: 2pt; }
.faith h2:first-child { margin-top: 0; }
.faith dl { margin: 0; } .faith dt { font-weight: bold; margin-top: 5pt; break-after: avoid; } .faith dd { margin: 1pt 0 0 0.18in; }
.faith .note { font-style: italic; } .faith .steps { padding-left: 0.22in; } .faith .steps li { margin-bottom: 5pt; break-inside: avoid; } .faith .steps.lit li { break-inside: auto; orphans: 3; widows: 3; }
.faith .tick { float: right; margin-left: 6pt; }
.faith h3 { font-size: 11pt; margin: 9pt 0 2pt; break-after: avoid; }
.faith .refs { font-size: 7.8pt; line-height: 1.3; color: #333; font-style: italic; margin: 1.5pt 0 0; break-before: avoid; }
.faith .refs span { font-style: normal; font-weight: bold; color: #555; font-size: 7pt; text-transform: uppercase; letter-spacing: .06em; }
.faith dd.prayer { font-style: italic; } .faith dd.prayer .refs { font-style: italic; }
.faith .when { font-weight: normal; font-style: italic; color: #555; font-size: 8.5pt; margin-left: 4pt; }
.day { margin-bottom: 8pt; }
.bookend { border: 1.2px solid #111; border-radius: 6pt; padding: 6pt 8pt 4pt; margin: 6pt 0 8pt; break-inside: avoid; font-size: 8.4pt; line-height: 1.3; }
.bookend p { margin: 0 0 4pt; } .bookend .tl { width: 100%; height: auto; display: block; margin: 2pt 0 1pt; }
.bookend .tcap { font-size: 6.8pt; font-style: italic; color: #555; margin: 0; }
.cols:empty { display: none; }
.dayhead { font-size: 9pt; font-weight: bold; border-top: 1.5px solid #111; border-bottom: 0.6px solid #111; padding: 2pt 0; margin: 2pt 0 5pt; break-after: avoid; }
.dayhead span { font-weight: normal; }
.cols { column-count: 2; column-gap: 0.2in; column-rule: 0.4px solid #bbb; font-size: 8.4pt; line-height: 1.24; text-align: justify; hyphens: auto; }
.cols p { margin: 0 0 2.5pt; text-indent: 0.12in; }
.cols h3.book { font-size: 12pt; text-align: center; margin: 4pt 0 2pt; column-span: none; break-after: avoid; letter-spacing: .03em; }
.cols h4.ch { font-size: 8.8pt; margin: 5pt 0 1.5pt; text-transform: uppercase; letter-spacing: .08em; break-after: avoid; }
.cols sup { font-size: 5.6pt; vertical-align: 2.2pt; line-height: 0; margin-right: 1pt; font-weight: bold; }
.cols .q { padding-left: 0.16in; text-indent: -0.1in; text-align: left; } .cols .q2 { padding-left: 0.3in; text-indent: -0.1in; text-align: left; }
.cols .d { font-style: italic; font-size: 7.8pt; margin: 1pt 0 2pt; } .cols .s { font-style: italic; text-align: center; margin: 3pt 0; }
`;
