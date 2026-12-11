// The photo at the top of each pairing card: our own where we have a good one, otherwise the pairing's Unsplash photo.
import { pairingStock, stock } from './stock.js';
import { photo } from './photos.js';
const own = {
  'chianti-classico-pecorino-toscano': 58,
  'langhe-nebbiolo-parmigiano-reggiano': 25,
  'lambrusco-parmigiano-reggiano': 21,
  'central-otago-pinot-gruyere': 186,
};
export function cardPhoto(slug) {
  if (own[slug]) { const n = own[slug], p = photo(n), id = String(n).padStart(3, '0'); return p ? { src: `/photos/${id}-800.webp`, alt: p.alt } : null; }
  const k = pairingStock[slug];
  return k ? { src: `/stock/${k}-800.webp`, alt: stock[k].alt } : null;
}
