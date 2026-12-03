// Builds the printable guides and referral rewards as HTML in print/out/, ready for print/pdf.py.
// Data comes from the site's own catalogue and glossary, so the PDFs never disagree with the site.
import { writeFileSync, mkdirSync } from 'node:fs';
import { cheeses, wines, extras, christmas } from '../src/data/catalogue.js';
import { glossary } from '../src/data/glossary.js';

const ROOT = new URL('..', import.meta.url).pathname;
mkdirSync(ROOT + 'print/out', { recursive: true });
const W = Object.fromEntries(wines.map((w) => [w.id, w]));
const C = Object.fromEntries(cheeses.map((c) => [c.id, c]));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Links point at the live site; the printed text never shows a temporary address.
const SITE_URL = 'https://thecheeseandwineco.tczancan.workers.dev';
const link = (path, text) => `<a href="${SITE_URL}${path}" style="color:inherit">${text}</a>`;

const css = (size = 'A4') => `
@font-face { font-family: Jost; src: url('${ROOT}public/fonts/Jost.woff2'); font-weight: 100 900; }
@font-face { font-family: 'Playfair Display'; src: url('${ROOT}public/fonts/PlayfairDisplay-Italic.woff2'); font-style: italic; font-weight: 400 900; }
@page { size: ${size}; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; font-family: Jost, sans-serif; color: #393738; font-size: 10.5pt; line-height: 1.45; }
.page { width: 100%; height: ${size === 'A4' ? '297mm' : '210mm'}; padding: 18mm 18mm 16mm; position: relative; page-break-after: always; overflow: hidden; }
.page:last-child { page-break-after: auto; }
.blush { background: #F3DAD4; --acc: #7B1E34; } .sage { background: #E2E6D3; --acc: #56632F; }
.med { background: #D6E4EE; --acc: #2F5D7C; } .lilac { background: #E4DCE8; --acc: #5A2D4F; }
.kicker { font-weight: 600; font-size: 8.5pt; letter-spacing: .22em; text-transform: uppercase; color: var(--acc); margin: 0 0 4mm; }
h1 { font-weight: 600; font-size: 40pt; line-height: 1.02; margin: 0 0 6mm; letter-spacing: -.01em; }
h2 { font-weight: 600; font-size: 22pt; line-height: 1.1; margin: 0 0 5mm; }
h3 { font-weight: 600; font-size: 12pt; margin: 0 0 2mm; }
em, .it { font-family: 'Playfair Display', serif; font-style: italic; font-weight: 400; }
.panel { background: rgba(255,255,255,.72); border-radius: 5mm; padding: 6mm 7mm; margin-bottom: 5mm; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; }
.cols3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 5mm; }
table { width: 100%; border-collapse: collapse; font-size: 10pt; }
th { text-align: left; font-weight: 600; font-size: 8pt; letter-spacing: .14em; text-transform: uppercase; color: var(--acc); padding: 2mm 2mm; }
td { padding: 2.2mm 2mm; border-top: .3mm solid rgba(57,55,56,.18); }
ul { margin: 0; padding-left: 4.5mm; } li { margin: 0 0 1.5mm; }
.small { font-size: 8.5pt; } .muted { opacity: .8; }
.foot { position: absolute; left: 18mm; right: 18mm; bottom: 10mm; display: flex; justify-content: space-between; font-size: 6.5pt; letter-spacing: .06em; text-transform: uppercase; gap: 6mm; }
.logo { height: 18mm; } .logo.big { height: 34mm; }
.dense { font-size: 8.6pt; line-height: 1.35; } .dense .panel { padding: 4.5mm 5mm; margin-bottom: 4mm; } .dense li { margin-bottom: 1mm; }
`;
const foot = (n) => `<div class="foot"><span>The Cheese &amp; Wine Co · @thecheeseandwineco</span><span>For adults of legal drinking age where you live · Enjoy responsibly${n ? ' · ' + n : ''}</span></div>`;
const logo = `<img class="logo" src="${ROOT}public/brand/lockup_dark.webp" alt="The Cheese &amp; Wine Co" />`;
const doc = (title, body, size) => `<!doctype html><html lang="en-AU"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${css(size)}</style></head><body>${body}</body></html>`;
const wineLine = (id) => { const w = W[id]; return `<strong>${esc(w.name)}</strong>: ${esc(w.au)} · ${esc(w.it)} · ${esc(w.world)}`; };

// ── 1. The Christmas Board (free guide at sign-up)
{
  const per = (g, each) => { const n = g <= 8 ? 3 : g <= 14 ? 4 : 5; const total = g * each; return { n, total, each: Math.round(total / n / 10) * 10 }; };
  const rows = [4, 6, 8, 10, 12, 16, 20].map((g) => { const a = per(g, 50), b = per(g, 100);
    return `<tr><td><strong>${g}</strong></td><td>${a.n}</td><td>${(a.total / 1000).toFixed(1)} kg · about ${a.each} g of each</td><td>${(b.total / 1000).toFixed(1)} kg · about ${b.each} g of each</td></tr>`; }).join('');
  const board = (ids) => ids.map((id) => `<li><strong>${esc(C[id].name)}</strong>: ${esc(C[id].note)}</li>`).join('');
  const S = christmas.summer, Wi = christmas.winter;
  const html = doc('The Christmas Board', `
  <section class="page blush">${logo.replace('class="logo"', 'class="logo big"')}
    <div style="position:absolute;left:18mm;right:18mm;top:95mm">
      <p class="kicker">A free guide from The Board</p>
      <h1>The Christmas <em>Board</em></h1>
      <p style="font-size:15pt;max-width:140mm">For a summer Christmas <em>or</em> a winter one, wherever you are in the world.</p>
      <p style="max-width:130mm;margin-top:10mm">Inside: how much cheese to buy, a summer board and a winter board, what to pour with each, and a countdown to the big day.</p>
    </div>${foot('')}</section>

  <section class="page med">
    <p class="kicker">Step one</p><h2>How much to <em>buy</em></h2>
    <p style="max-width:150mm">Our rule of thumb: about <strong>50 g of cheese per person</strong> if the board comes before a meal, and about <strong>100 g</strong> if the board <em>is</em> the meal. Three cheeses for up to 8 people, four for up to 14, five for more.</p>
    <div class="panel"><table><tr><th>Guests</th><th>Cheeses</th><th>Before a meal</th><th>As the meal</th></tr>${rows}</table></div>
    <div class="cols"><div class="panel"><h3>Pick for contrast</h3><p>One <strong>soft</strong>, one <strong>firm</strong>, one <strong>bold</strong>. Add another firm, then another soft, as the table grows.</p></div>
    <div class="panel"><h3>Want it done for you?</h3><p>${link('/tools/board-builder/?s=summer', '<strong>Our Board Builder</strong>')} does the maths and the picking, Christmas mode included, for any number of guests.</p></div></div>
    ${foot('2')}</section>

  <section class="page med">
    <p class="kicker">Southern hemisphere · ${esc(S.label)}</p><h2>The summer <em>board</em></h2>
    <div class="cols"><div class="panel"><h3>The cheeses</h3><ul>${board(['brie', 'goat', 'comte', 'gorgonzola-dolce'])}</ul></div>
    <div class="panel"><h3>To pour</h3><ul><li>${wineLine('sparkling')}. For the toast.</li><li>${wineLine('white-crisp')}</li><li>${wineLine('rose')}</li></ul></div></div>
    <div class="cols"><div class="panel"><h3>Alongside</h3><p>${esc([...S.extras, ...extras.soft, ...extras.firm].join(', '))}.</p></div>
    <div class="panel"><h3>Beat the heat</h3><p>${esc(S.tip)}</p></div></div>
    ${foot('3')}</section>

  <section class="page lilac">
    <p class="kicker">Northern hemisphere · ${esc(Wi.label)}</p><h2>The winter <em>board</em></h2>
    <div class="cols"><div class="panel"><h3>The cheeses</h3><ul>${board(['brie', 'comte', 'parmigiano', 'stilton'])}</ul></div>
    <div class="panel"><h3>To pour</h3><ul><li>${wineLine('sparkling')}. For the toast.</li><li>${wineLine('red-bold')}</li><li>${wineLine('fortified')}. With the blue, at the end.</li></ul></div></div>
    <div class="cols"><div class="panel"><h3>Alongside</h3><p>${esc([...Wi.extras, ...extras.firm, ...extras.bold].join(', '))}.</p></div>
    <div class="panel"><h3>By the fire</h3><p>${esc(Wi.tip)}</p></div></div>
    ${foot('4')}</section>

  <section class="page sage">
    <p class="kicker">Step last</p><h2>The <em>countdown</em></h2>
    <div class="panel"><table>
      <tr><th style="width:38mm">When</th><th>What</th></tr>
      <tr><td><strong>Two days before</strong></td><td>Shop. Ask for your cheese cut fresh, and keep it wrapped in baking or cheese paper in the fridge.</td></tr>
      <tr><td><strong>The morning</strong></td><td>Chill the sparkling and the whites. Wash the fruit, toast the nuts.</td></tr>
      <tr><td><strong>An hour before</strong></td><td>Take the cheese out of the fridge. Cut the hard cheeses; leave the soft ones whole, each with its own knife.</td></tr>
      <tr><td><strong>On the table</strong></td><td>Plenty of water, plenty of food, and a plan for everyone to get home safely.</td></tr>
      <tr><td><strong>Boxing Day</strong></td><td>Rewrap the leftovers in fresh paper. Grate hard ends into pasta or over a salad.</td></tr>
    </table></div>
    <div class="cols"><div class="panel"><h3>Share your board</h3><p>Post it in your Story and tag <strong>@thecheeseandwineco</strong>. The best boards make it into The Board.</p></div>
    <div class="panel"><h3>Questions?</h3><p>Reply to any issue of The Board, or ${link('/ask/', '<strong>Ask The Board</strong>')} on our website.</p></div></div>
    <p class="small muted">Quantities and serving tips are our own recommendations. Buon Natale, and merry Christmas from Sydney to Italy and everywhere in between.</p>
    ${foot('5')}</section>`);
  writeFileSync(ROOT + 'print/out/the-christmas-board.html', html);
}

// ── 2. Label cheat sheet with a cut-out wallet card (referral reward 1)
{
  const g = (t) => glossary.find((x) => x.term === t);
  const sweet = ['Brut nature', 'Extra brut', 'Brut', 'Extra dry (extra sec)', 'Dry (sec, secco)', 'Demi-sec (medium dry)', 'Doux (dolce, sweet)'].map(g);
  const short = (m) => (m.match(/(less than|between|more than)[^.]*litre/) || [m])[0];
  const groups = [['Italy', 'Italy'], ['Spain (Rioja)', 'Spain'], ['Port', 'Portugal'], ['Australia', 'Australia'], ['United States', 'United States']];
  const html = doc('Label cheat sheet', `
  <section class="page lilac dense">${logo}
    <p class="kicker" style="margin-top:6mm">A reward for sharing The Board</p><h2>The label <em>cheat sheet</em></h2>
    <div class="panel"><h3>How sweet is that sparkling? (sugar per litre)</h3><table>${sweet.map((x) => `<tr><td style="width:55mm"><strong>${esc(x.term)}</strong></td><td>${esc(short(x.means))}</td></tr>`).join('')}</table></div>
    <div class="cols">${groups.slice(0, 2).map(([label, region]) => `<div class="panel"><h3>${label}</h3><ul>${glossary.filter((x) => x.region === region && x.kind === 'wine').map((x) => `<li><strong>${esc(x.term.replace(/ \((Rioja|Australia|United States)\)/, ''))}</strong>: ${esc(x.means)}</li>`).join('')}</ul></div>`).join('')}</div>
    <p class="small muted">Sources: Regulation (EU) 2019/33; Italian wine law; DOCa Rioja; IVDP; Wine Australia; TTB and 27 CFR 4.27. Full sources in ${link('/tools/label-decoder/', 'our label decoder')}. Checked December 2026.</p>
    ${foot('')}</section>
  <section class="page lilac dense">
    <div class="cols3" style="margin-top:2mm">${groups.slice(2).map(([label, region]) => `<div class="panel"><h3>${label}</h3><ul>${glossary.filter((x) => x.region === region && x.kind === 'wine').map((x) => `<li><strong>${esc(x.term.replace(/ \((Rioja|Australia|United States)\)/, ''))}</strong>: ${esc(x.means)}</li>`).join('')}</ul></div>`).join('')}</div>
    <p class="kicker" style="margin-top:6mm">Cut out, fold in half, keep in your wallet</p><h2>The wallet <em>card</em></h2>
    <div style="display:flex;gap:0;margin-top:10mm">
      <div style="width:85mm;height:55mm;background:#fff;border:.3mm dashed #393738;border-radius:3mm 0 0 3mm;padding:4mm;font-size:7.5pt;line-height:1.35">
        <div style="font-weight:600;letter-spacing:.16em;font-size:6.5pt;color:#5A2D4F">SPARKLING · SUGAR PER LITRE</div>
        ${sweet.map((x) => `<div style="display:flex;justify-content:space-between"><span>${esc(x.term.split(' (')[0])}</span><span>${esc(short(x.means).replace(' grams of sugar per litre', ' g/L').replace('less than', '<').replace('more than', '>').replace('between ', '').replace(' and ', '–'))}</span></div>`).join('')}
      </div>
      <div style="width:85mm;height:55mm;background:#fff;border:.3mm dashed #393738;border-left:none;border-radius:0 3mm 3mm 0;padding:4mm;font-size:7.5pt;line-height:1.35">
        <div style="font-weight:600;letter-spacing:.16em;font-size:6.5pt;color:#5A2D4F">THE 85% RULES · RIOJA REDS</div>
        <div>AU region, grape or vintage: 85%+</div><div>US AVA: 85%+ · US vintage with AVA: 95%+</div>
        <div style="margin-top:1.5mm">Crianza: 2 yrs, 1 in oak</div><div>Reserva: 3 yrs, 1 in oak</div><div>Gran Reserva: 5 yrs, 2 in oak, 2 in bottle</div>
        <div style="margin-top:2mm;font-size:6.5pt">@thecheeseandwineco</div>
      </div>
    </div>
    ${foot('')}</section>`);
  writeFileSync(ROOT + 'print/out/label-cheat-sheet.html', html);
}

// ── 3. Fridge chart: cheese styles and what to pour (referral reward 2), A4 landscape
{
  const cats = [['fresh', 'Fresh and goat’s'], ['bloomy', 'Soft, white rind'], ['goat-sheep', 'Sheep’s milk'], ['firm', 'Firm and mountain'], ['washed', 'Washed rind'], ['blue', 'Blue']];
  const role = { fresh: 'soft', bloomy: 'soft', 'goat-sheep': 'firm', firm: 'firm', washed: 'bold', blue: 'bold' };
  const rows = cats.map(([cat, label]) => {
    const cs = cheeses.filter((c) => c.cat === cat); if (!cs.length) return '';
    const ws = [...new Set(cs.flatMap((c) => c.wines))];
    return `<tr><td><strong>${label}</strong><br><span class="small">${esc(cs.map((c) => c.name).join(', '))}</span></td><td>${ws.map((id) => `<strong>${esc(W[id].name)}</strong> <span class="small">(${esc(W[id].au)} · ${esc(W[id].it)} · ${esc(W[id].world)})</span>`).join('<br>')}</td><td class="small">${esc(extras[role[cat]].join(', '))}</td></tr>`;
  }).join('');
  const html = doc('Fridge chart', `
  <section class="page sage dense"><div style="display:flex;justify-content:space-between;align-items:flex-start">${logo}<p class="kicker">A reward for sharing The Board</p></div>
    <h2 style="margin-top:2mm">What to pour <em>with</em> what</h2><p class="small" style="margin:-3mm 0 4mm">Bubbles against cream, acidity for tang, sweetness against salt. Rate every pairing in ${link('/pairing-index/', 'our Pairing Index')}.</p>
    <div class="panel"><table><tr><th style="width:62mm">The cheese</th><th>Pour</th><th style="width:52mm">Serve with</th></tr>${rows}</table></div>
    ${foot('')}</section>`, 'A4 landscape');
  writeFileSync(ROOT + 'print/out/fridge-chart.html', html);
}
console.log('ok');
