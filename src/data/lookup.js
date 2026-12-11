// "What goes with…?" and site search: words readers type, mapped to our catalogue.
// Grape and region words only sort a wine into one of our eight broad styles (a style guide, not a fact claim).
// A cheese that isn't on our list maps to the closest one we have, and the page says "closest on our list".
import { cheeses, wines } from './catalogue.js';
import { pairings } from './pairings.js';
import { producers, wineCategories, cheeseCategories } from './producers.js';
import { guides } from './guides.js';
const guideFor = (id) => { const g = guides.find((x) => x.id === id || (x.id === 'gorgonzola' && id.startsWith('gorgonzola'))); return g ? `/cheese/${g.slug}/` : null; };

export const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

export const wineWords = {
  sparkling: ['sparkling', 'champagne', 'prosecco', 'franciacorta', 'cava', 'cremant', 'pet nat', 'bubbles', 'trentodoc', 'brut', 'blanc de blancs'],
  'white-crisp': ['riesling', 'sauvignon blanc', 'semillon', 'vermentino', 'pinot grigio', 'pinot gris', 'albarino', 'gruner veltliner', 'sancerre', 'chablis', 'soave', 'verdicchio', 'muscadet', 'assyrtiko', 'crisp white'],
  'white-rich': ['chardonnay', 'viognier', 'white burgundy', 'fiano', 'marsanne', 'roussanne', 'rich white'],
  rose: ['rose', 'rosato', 'rosado'],
  'red-light': ['pinot noir', 'sangiovese', 'chianti', 'gamay', 'beaujolais', 'lambrusco', 'barbera', 'dolcetto', 'frappato', 'valpolicella', 'light red', 'lighter red'],
  'red-bold': ['shiraz', 'syrah', 'cabernet', 'cabernet sauvignon', 'nebbiolo', 'barolo', 'barbaresco', 'malbec', 'tempranillo', 'rioja', 'ribera del duero', 'montepulciano', 'zinfandel', 'primitivo', 'merlot', 'amarone', 'aglianico', 'brunello', 'bold red'],
  sweet: ['sauternes', 'tokaji', 'passito', 'dessert wine', 'late harvest', 'botrytis', 'ice wine', 'vin santo', 'recioto', 'sweet wine', 'sticky'],
  fortified: ['port', 'sherry', 'muscat', 'rutherglen', 'marsala', 'madeira', 'tawny', 'topaque', 'muscadelle', 'fortified', 'oloroso', 'pedro ximenez'],
};

// Extra words for cheeses. `closest: true` means the word is a different cheese and we show our nearest one.
export const cheeseWords = {
  brie: [['brie'], ['camembert', 'triple cream', 'double cream', 'bloomy', 'white mould']],
  goat: [['goat', 'goats cheese', 'chevre'], []],
  'pecorino-sardo': [['pecorino sardo', 'pecorino'], []],
  cheddar: [['cheddar', 'aged cheddar', 'vintage cheddar'], []],
  parmigiano: [['parmigiano', 'parmigiano reggiano', 'parmesan'], ['grana padano']],
  'pecorino-toscano': [['pecorino toscano', 'pecorino'], ['pecorino romano']],
  comte: [['comte'], ['beaufort', 'mountain cheese']],
  'gorgonzola-dolce': [['gorgonzola dolce', 'gorgonzola', 'blue', 'blue cheese'], []],
  'gorgonzola-piccante': [['gorgonzola piccante', 'gorgonzola', 'blue', 'blue cheese'], []],
  'aus-blue': [['australian blue', 'blue', 'blue cheese'], []],
  crottin: [['crottin', 'crottin de chavignol'], []],
  manchego: [['manchego'], []],
  gruyere: [['gruyere', 'le gruyere'], ['emmental', 'swiss cheese']],
  roquefort: [['roquefort', 'blue', 'blue cheese'], []],
  stilton: [['stilton', 'blue', 'blue cheese'], []],
  taleggio: [['taleggio', 'washed rind'], ['fontina', 'epoisses', 'stinky cheese']],
};

const pairingTitle = (slug) => { const p = pairings.find((x) => x.slug === slug); return p ? { slug, title: `${p.wine} with ${p.cheese}`, tint: p.tint } : null; };
const pick = (list) => list.slice(0, 4).map((p) => ({ producer: p.producer, product: p.product, country: p.country, region: p.region, award: p.award, source: p.source }));

// Everything the lookup page needs, already joined, so the browser does no fetching.
export function lookupData() {
  const cheeseOut = cheeses.map((c) => {
    const [words, closest] = cheeseWords[c.id] || [[norm(c.name)], []];
    return {
      type: 'cheese', guide: guideFor(c.id), id: c.id, name: c.name, milk: c.milk, note: c.note, country: c.country,
      style: cheeseCategories[c.cat], words: [norm(c.name), ...words.map(norm)], closest: closest.map(norm),
      wines: c.wines.map((w) => { const x = wines.find((y) => y.id === w); return { id: x.id, name: x.name, au: x.au, it: x.it, world: x.world, note: x.note }; }),
      pairings: [c.pairing, c.alt].filter(Boolean).map(pairingTitle).filter(Boolean),
      producers: pick(producers.filter((p) => p.kind === 'cheese' && p.cat === c.cat)),
    };
  });
  const wineOut = wines.map((w) => {
    const goes = cheeses.filter((c) => c.wines.includes(w.id));
    const slugs = [...new Set([w.pairing, ...goes.map((c) => c.pairing)].filter(Boolean))];
    return {
      type: 'wine', id: w.id, name: w.name, note: w.note, au: w.au, it: w.it, world: w.world,
      words: [norm(w.name), ...(wineWords[w.id] || []).map(norm)], closest: [],
      cheeses: goes.map((c) => ({ id: c.id, name: c.name, note: c.note })),
      pairings: slugs.map(pairingTitle).filter(Boolean).slice(0, 4),
      producers: pick(producers.filter((p) => p.kind === 'wine' && p.cat === w.id)),
    };
  });
  return [...cheeseOut, ...wineOut];
}
export { wineCategories };
