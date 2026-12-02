// Catalogue used by the Board Builder and Find your match.
// Cheese and wine *styles*, each linked to Pairing Index pages where we have one.
// Facts here repeat only what is already checked in pairings.js; tasting notes are our opinion.

// role: soft | firm | bold (for building a board with contrast)
// taste: mild | nutty | tangy | strong
// cat: producer category (see producers.js)
export const cheeses = [
  { id: 'brie', name: 'Brie', milk: 'Cow', role: 'soft', taste: 'mild', cat: 'bloomy', country: 'Anywhere', crowd: true,
    note: 'Buttery and gentle, with an edible white rind.', wines: ['sparkling'], pairing: 'tasmanian-sparkling-brie' },
  { id: 'goat', name: 'Fresh goat’s cheese', milk: 'Goat', role: 'soft', taste: 'tangy', cat: 'fresh', country: 'Anywhere', crowd: true,
    note: 'Bright, tangy and spreadable.', wines: ['white-crisp'], pairing: 'hunter-semillon-goats-cheese' },
  { id: 'pecorino-sardo', name: 'Pecorino Sardo dolce', milk: 'Sheep', role: 'soft', taste: 'mild', cat: 'goat-sheep', country: 'Italy', crowd: true,
    note: 'Young, milky sheep’s cheese from Sardegna.', wines: ['white-crisp'], pairing: 'vermentino-pecorino-sardo' },
  { id: 'cheddar', name: 'Aged cheddar', milk: 'Cow', role: 'firm', taste: 'nutty', cat: 'firm', country: 'Australia', crowd: true,
    note: 'Firm, savoury and a little crystalline.', wines: ['red-bold'], pairing: 'barossa-shiraz-aged-cheddar' },
  { id: 'parmigiano', name: 'Parmigiano Reggiano', milk: 'Cow', role: 'firm', taste: 'nutty', cat: 'firm', country: 'Italy', crowd: true,
    note: 'Savoury crunch; aged at least 12 months.', wines: ['red-light', 'red-bold'], pairing: 'langhe-nebbiolo-parmigiano-reggiano', alt: 'lambrusco-parmigiano-reggiano' },
  { id: 'pecorino-toscano', name: 'Pecorino Toscano', milk: 'Sheep', role: 'firm', taste: 'nutty', cat: 'goat-sheep', country: 'Italy', crowd: true,
    note: 'Firm, nutty sheep’s cheese from Toscana.', wines: ['red-light'], pairing: 'chianti-classico-pecorino-toscano' },
  { id: 'comte', name: 'Comté', milk: 'Cow', role: 'firm', taste: 'nutty', cat: 'firm', country: 'Anywhere', crowd: true,
    note: 'Raw-milk mountain cheese from the Jura; nutty and long.', wines: ['white-rich'], pairing: 'margaret-river-chardonnay-comte' },
  { id: 'gorgonzola-dolce', name: 'Gorgonzola dolce', milk: 'Cow', role: 'bold', taste: 'strong', cat: 'blue', country: 'Italy', crowd: true,
    note: 'The soft, creamy, gentler Gorgonzola.', wines: ['fortified', 'sweet'], pairing: 'rutherglen-muscat-gorgonzola-dolce' },
  { id: 'gorgonzola-piccante', name: 'Gorgonzola piccante', milk: 'Cow', role: 'bold', taste: 'strong', cat: 'blue', country: 'Italy', crowd: false,
    note: 'Older, firmer and sharper.', wines: ['sweet'], pairing: 'passito-di-pantelleria-gorgonzola-piccante' },
  { id: 'aus-blue', name: 'Australian blue', milk: 'Cow', role: 'bold', taste: 'strong', cat: 'blue', country: 'Australia', crowd: false,
    note: 'An Australian blue, Inverloch Blue, was named Best Australian Cheese at the 2025 World Cheese Awards.', wines: ['fortified', 'sweet'], pairing: 'rutherglen-muscat-gorgonzola-dolce' },
  { id: 'taleggio', name: 'Taleggio', milk: 'Cow', role: 'bold', taste: 'strong', cat: 'washed', country: 'Italy', crowd: false,
    note: 'Washed rind: smells louder than it tastes.', wines: ['white-crisp'], pairing: 'clare-riesling-taleggio' },
];

// Wine styles. pairing = a Pairing Index page to point to for this style.
export const wines = [
  { id: 'sparkling', name: 'Sparkling', au: 'Tasmanian sparkling', it: 'Franciacorta', note: 'Bubbles cut through creamy cheese.', pairing: 'tasmanian-sparkling-brie' },
  { id: 'white-crisp', name: 'Crisp white', au: 'Hunter semillon or Clare riesling', it: 'Vermentino', note: 'Bright acidity for fresh, tangy and washed-rind cheeses.', pairing: 'hunter-semillon-goats-cheese' },
  { id: 'white-rich', name: 'Rich white', au: 'Margaret River chardonnay', it: 'A textured white from Etna or Friuli', note: 'Toasty and nutty, for firm mountain cheeses.', pairing: 'margaret-river-chardonnay-comte' },
  { id: 'rose', name: 'Rosé', au: 'McLaren Vale rosé', it: 'A rosato or a pale Lambrusco di Sorbara', note: 'Fresh and easy with a mixed board.', pairing: null },
  { id: 'red-light', name: 'Lighter red', au: 'Tasmanian pinot noir', it: 'Chianti Classico or Lambrusco', note: 'Fresh acidity, gentle tannin.', pairing: 'chianti-classico-pecorino-toscano' },
  { id: 'red-bold', name: 'Bold red', au: 'Barossa or Clare shiraz', it: 'Nebbiolo or Montepulciano d’Abruzzo', note: 'Weight and tannin for firm, aged cheese.', pairing: 'barossa-shiraz-aged-cheddar' },
  { id: 'sweet', name: 'Sweet', au: 'An Australian dessert wine', it: 'Passito di Pantelleria', note: 'Sweetness against salt: the blue-cheese trick.', pairing: 'passito-di-pantelleria-gorgonzola-piccante' },
  { id: 'fortified', name: 'Fortified', au: 'Rutherglen Muscat', it: 'Marsala', note: 'Rich and raisiny for blue cheese.', pairing: 'rutherglen-muscat-gorgonzola-dolce' },
];

export const extras = {
  soft: ['a crusty baguette', 'fresh pear or apple'],
  firm: ['crackers', 'walnuts or almonds', 'olives'],
  bold: ['honey or fig paste', 'dried figs or muscatels'],
};
