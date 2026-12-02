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
  { id: 'crottin', name: 'Crottin de Chavignol', milk: 'Goat', role: 'soft', taste: 'tangy', cat: 'fresh', country: 'France', crowd: true,
    note: 'A small raw-milk goat’s cheese from the Loire; tangy young, nutty older.', wines: ['white-crisp'], pairing: 'sancerre-crottin-de-chavignol' },
  { id: 'manchego', name: 'Manchego', milk: 'Sheep', role: 'firm', taste: 'nutty', cat: 'goat-sheep', country: 'Spain', crowd: true,
    note: 'Firm, nutty sheep’s cheese from La Mancha.', wines: ['red-bold'], pairing: 'rioja-manchego' },
  { id: 'gruyere', name: 'Le Gruyère', milk: 'Cow', role: 'firm', taste: 'nutty', cat: 'firm', country: 'Switzerland', crowd: true,
    note: 'Raw-milk Swiss mountain cheese; nutty and savoury.', wines: ['red-light', 'white-rich'], pairing: 'central-otago-pinot-gruyere' },
  { id: 'roquefort', name: 'Roquefort', milk: 'Sheep', role: 'bold', taste: 'strong', cat: 'blue', country: 'France', crowd: false,
    note: 'Salty, tangy sheep’s milk blue ripened in caves in southern France.', wines: ['sweet'], pairing: 'sauternes-roquefort' },
  { id: 'stilton', name: 'Stilton', milk: 'Cow', role: 'bold', taste: 'strong', cat: 'blue', country: 'UK', crowd: true,
    note: 'Creamy, crumbly English blue from three counties.', wines: ['fortified'], pairing: 'port-stilton' },
  { id: 'taleggio', name: 'Taleggio', milk: 'Cow', role: 'bold', taste: 'strong', cat: 'washed', country: 'Italy', crowd: false,
    note: 'Washed rind: smells louder than it tastes.', wines: ['white-crisp'], pairing: 'clare-riesling-taleggio' },
];

// Wine styles. pairing = a Pairing Index page to point to for this style.
export const wines = [
  { id: 'sparkling', name: 'Sparkling', au: 'Tasmanian sparkling', it: 'Franciacorta', world: 'Champagne or English sparkling', note: 'Bubbles cut through creamy cheese.', pairing: 'tasmanian-sparkling-brie' },
  { id: 'white-crisp', name: 'Crisp white', au: 'Hunter semillon or Clare riesling', it: 'Vermentino', world: 'Sancerre or Marlborough sauvignon blanc', note: 'Bright acidity for fresh, tangy and washed-rind cheeses.', pairing: 'hunter-semillon-goats-cheese' },
  { id: 'white-rich', name: 'Rich white', au: 'Margaret River chardonnay', it: 'A textured white from Etna or Friuli', world: 'White Burgundy', note: 'Toasty and nutty, for firm mountain cheeses.', pairing: 'margaret-river-chardonnay-comte' },
  { id: 'rose', name: 'Rosé', au: 'McLaren Vale rosé', it: 'A rosato or a pale Lambrusco di Sorbara', world: 'Provence rosé', note: 'Fresh and easy with a mixed board.', pairing: null },
  { id: 'red-light', name: 'Lighter red', au: 'Tasmanian pinot noir', it: 'Chianti Classico or Lambrusco', world: 'Beaujolais or New Zealand pinot noir', note: 'Fresh acidity, gentle tannin.', pairing: 'chianti-classico-pecorino-toscano' },
  { id: 'red-bold', name: 'Bold red', au: 'Barossa or Clare shiraz', it: 'Nebbiolo or Montepulciano d’Abruzzo', world: 'Rioja, Ribera del Duero or a Rhône red', note: 'Weight and tannin for firm, aged cheese.', pairing: 'barossa-shiraz-aged-cheddar' },
  { id: 'sweet', name: 'Sweet', au: 'An Australian dessert wine', it: 'Passito di Pantelleria', world: 'Sauternes or Tokaji', note: 'Sweetness against salt: the blue-cheese trick.', pairing: 'passito-di-pantelleria-gorgonzola-piccante' },
  { id: 'fortified', name: 'Fortified', au: 'Rutherglen Muscat', it: 'Marsala', world: 'Port or sherry', note: 'Rich and raisiny for blue cheese.', pairing: 'port-stilton' },
];

export const extras = {
  soft: ['a crusty baguette', 'fresh pear or apple'],
  firm: ['crackers', 'walnuts or almonds', 'olives'],
  bold: ['honey or fig paste', 'dried figs or muscatels'],
};

// Christmas boards, by hemisphere. Extras join the usual ones; wines steer the pour.
export const christmas = {
  summer: { label: 'Christmas in summer', extras: ['cherries', 'fresh mango or stone fruit'], wines: ['sparkling', 'white-crisp', 'rose', 'white-rich', 'red-light', 'sweet'], tip: 'Keep the board in the shade and put it out in batches: soft cheeses sweat fast in the heat. A lighter red can take a short chill.' },
  winter: { label: 'Christmas in winter', extras: ['dates', 'roasted chestnuts', 'glacé or dried fruit'], wines: ['fortified', 'red-bold', 'red-light', 'sweet', 'sparkling'], tip: 'Bring the cheeses up to room temperature slowly, away from the fire, and save the fortified wine for the blue at the end.' },
};
