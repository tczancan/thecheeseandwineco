// Site search index: built at build time from the same data the pages use.
import { pairings } from './pairings.js';
import { cheeses, wines } from './catalogue.js';
import { producers, wineCategories, cheeseCategories } from './producers.js';
import { glossary } from './glossary.js';
import { places, slugify } from './places.js';
import { wineWords, cheeseWords, norm } from './lookup.js';
import { guides } from './guides.js';

const pages = [
  ['The Pairing Index', '/pairing-index/', 'pairings rated by readers index'],
  ['Pair or swap: the pairing game', '/play/pair-or-swap/', 'game play swipe rate fun'],
  ['Which cheese are you? (quiz)', '/play/which-cheese-are-you/', 'personality quiz fun share'],
  ['Your tasting passport', '/play/passport/', 'stamps badges progress rated'],
  ['What goes with…?', '/tools/what-goes-with/', 'lookup match what to drink with cheese what cheese with wine'],
  ['Board Builder', '/tools/board-builder/', 'cheese board platter grazing how much cheese per person christmas party hosting'],
  ['Find your match', '/tools/find-your-match/', 'quiz questions match taste'],
  ['Label decoder', '/tools/label-decoder/', 'label words terms meaning'],
  ['Producers to know', '/producers/', 'award winners best producers wineries cheesemakers'],
  ['Places to visit', '/places/', 'travel visit tour map'],
  ['The Love List', '/love-list/', 'recommend favourite wineries restaurants shops bars community'],
  ['Quiz', '/quiz/', 'quiz trivia questions'],
  ['Cheese guides', '/cheese/', 'guide learn cheese facts keep store serve'],
  ['Journal', '/journal/', 'articles read stories hot takes'],
  ['Postcards', '/postcards/', 'photos travel italy'],
  ['Pair-along of the month', '/pair-along/', 'monthly pairing together'],
  ['Ask The Board', '/ask/', 'question ask help'],
  ['The Board newsletter', '/newsletter/', 'newsletter email subscribe sign up free guide'],
  ['How we choose and who pays', '/standards/', 'standards independence advertising sources'],
  ['Our story', '/journal/our-story/', 'about us history neutral bay bar sydney italy'],
];

export function searchIndex() {
  const out = [];
  const add = (k, t, u, hay) => out.push({ k, t, u, h: norm([t, hay].join(' ')) });
  pairings.forEach((p) => add('Pairing', `${p.wine} with ${p.cheese}`, `/pairing-index/${p.slug}/`,
    [p.grape, p.wineStyle, p.wineRegion, p.wineCountry, p.milk, p.cheeseStyle, p.cheeseOrigin, p.line].join(' ')));
  cheeses.forEach((c) => add('Cheese', c.name, `/tools/what-goes-with/?q=${encodeURIComponent(c.name)}`,
    [c.milk, c.country, cheeseCategories[c.cat], c.note, ...(cheeseWords[c.id] || [[], []]).flat()].join(' ')));
  wines.forEach((w) => add('Wine style', w.name, `/tools/what-goes-with/?q=${encodeURIComponent(w.name)}`,
    [w.au, w.it, w.world, w.note, ...(wineWords[w.id] || [])].join(' ')));
  producers.forEach((p) => add('Producer', p.producer, '/producers/',
    [p.product, p.region, p.country, p.award, p.kind === 'wine' ? wineCategories[p.cat] : cheeseCategories[p.cat]].join(' ')));
  glossary.forEach((g) => add('Label term', g.term, `/tools/label-decoder/?q=${encodeURIComponent(g.term.split(' (')[0])}`,
    [...(g.also || []), g.region, g.means].join(' ')));
  places.forEach((p) => add('Place', p.name, `/places/${slugify(p.country)}/#${p.id}`, [p.country, p.region, p.what].join(' ')));
  const posts = Object.values(import.meta.glob('../pages/journal/*.md', { eager: true }));
  posts.forEach((m) => add('Article', m.frontmatter.title, m.url, [m.frontmatter.description, m.frontmatter.pillar].join(' ')));
  guides.forEach((g) => add('Guide', `${g.name}: the guide`, `/cheese/${g.slug}/`, [g.kicker, g.intro, ...g.facts.map((f) => f[1])].join(' ')));
  pages.forEach(([t, u, h]) => add('Page', t, u, h));
  return out;
}
