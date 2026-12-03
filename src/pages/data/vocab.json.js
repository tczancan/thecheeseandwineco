// Every word the Board Builder can put in a board. The Worker refuses board emails containing other words,
// so nobody can use "Email me my board" to send their own text.
import { cheeses, wines, extras, christmas } from '../../data/catalogue.js';

export function GET() {
  const text = [
    ...cheeses.flatMap((c) => [c.name, c.note]),
    ...wines.flatMap((w) => [w.name, w.au, w.it, w.world, w.note]),
    ...Object.values(extras).flat(),
    ...Object.values(christmas).flatMap((x) => [x.label, x.tip, ...x.extras]),
    'Your Christmas board for before dinner the whole meal summer winter about g crackers and grissini Australia Italy Elsewhere board',
  ].join(' ');
  const words = [...new Set((text.toLowerCase().match(/[\p{L}’']+/gu) || []))].sort();
  return new Response(JSON.stringify(words), { headers: { 'content-type': 'application/json' } });
}
