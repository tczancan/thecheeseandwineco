// Plan-a-visit content per country, read by the Worker (/api/visit) so emails only ever carry our own text.
import { places, placeCountries, slugify } from '../../data/places.js';
import { pairings } from '../../data/pairings.js';
import { producers } from '../../data/producers.js';

const cut = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s);

export function GET() {
  const out = {};
  for (const country of placeCountries) {
    const here = places.filter((p) => p.country === country);
    const slugs = new Set(here.flatMap((p) => p.pairings));
    const pair = pairings.filter((p) => slugs.has(p.slug) || p.wineCountry === country || (p.cheeseOrigin || '').includes(country)).slice(0, 4);
    const makers = producers.filter((p) => p.country === country).slice(0, 5);
    out[slugify(country)] = {
      country,
      link: `/places/${slugify(country)}/`,
      places: cut(here.map((p) => `${p.name} (${p.region}): ${p.tip} Official site: ${p.url}`).join('  ·  '), 1400),
      pairings: cut(pair.length ? pair.map((p) => `${p.wine} with ${p.cheese}: ${p.line}`).join('  ·  ') : 'Browse the Pairing Index for pairings to try before you go.', 900),
      producers: cut(makers.length ? makers.map((m) => `${m.producer}, ${m.product} (${m.award})`).join('  ·  ') : 'We haven’t got an award-backed producer pick here yet. Ask at the cellar door or the cheese counter what’s won lately.', 1000),
    };
  }
  return new Response(JSON.stringify(out), { headers: { 'content-type': 'application/json' } });
}
