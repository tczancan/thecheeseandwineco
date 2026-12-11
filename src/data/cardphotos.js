// The photo at the top of each pairing card. Rule (Tiago, 11 Dec 2026): a photo must show the actual
// cheese or wine of that pairing, not a mood shot. Cards without a matching photo stay type-only.
import { pairingStock, stock } from './stock.js';
import { photo } from './photos.js';
const own = {
  'chianti-classico-pecorino-toscano': 74, // Tiago's Tuscan pecorino shop photo, picked 11 Dec 2026
  'langhe-nebbiolo-parmigiano-reggiano': 25,
  'lambrusco-parmigiano-reggiano': 21,
};
// Unsplash photos that show the pairing's cheese style. Everything else is type-only until a matching photo is approved.
const stockOk = new Set(['hunter-semillon-goats-cheese', 'tasmanian-sparkling-brie', 'sancerre-crottin-de-chavignol']);
export function cardPhoto(slug) {
  if (own[slug]) { const n = own[slug], p = photo(n), id = String(n).padStart(3, '0'); return p ? { src: `/photos/${id}-800.webp`, alt: p.alt } : null; }
  const k = stockOk.has(slug) && pairingStock[slug];
  return k ? { src: `/stock/${k}-800.webp`, alt: stock[k].alt } : null;
}
// For the pairing page, which shows the photo with its credit: { own: n } or { stock: key }, or null.
export function pairingPhotoRef(slug) {
  if (own[slug]) return { own: own[slug] };
  return stockOk.has(slug) && pairingStock[slug] ? { stock: pairingStock[slug] } : null;
}
