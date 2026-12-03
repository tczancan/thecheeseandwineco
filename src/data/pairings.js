// The Pairing Index — seed pairings.
// Facts on these pages are checked against a primary source (consortium, regulator or producer body),
// listed under `sources`. Tasting notes are our own opinion.
// Tints follow the brand kit: blush (reds, rosé), sage (Italian reds, pecorino, herbs),
// med (whites, sparkling, summer), lilac (dessert wines, blue cheese).

const allPairings = [
  {
    slug: 'barossa-shiraz-aged-cheddar',
    wine: 'Barossa shiraz', grape: 'Shiraz', wineStyle: 'Red', wineRegion: 'Barossa Valley, SA', wineCountry: 'Australia',
    cheese: 'Aged cheddar', milk: 'Cow', cheeseStyle: 'Firm', cheeseOrigin: 'Anywhere good cheddar is made',
    tint: 'blush',
    line: 'Big fruit, big cheese. Neither backs down.',
    why: 'Ripe, dark fruit and a firm, crystalline cheddar. Both have the weight to stand up to each other, so neither one disappears.',
    tip: 'Look for a cheddar aged long enough to have those crunchy crystals.',
    sources: [],
  },
  {
    slug: 'chianti-classico-pecorino-toscano',
    wine: 'Chianti Classico', grape: 'Sangiovese', wineStyle: 'Red', wineRegion: 'Chianti Classico, Toscana', wineCountry: 'Italy',
    cheese: 'Pecorino Toscano', milk: 'Sheep', cheeseStyle: 'Firm', cheeseOrigin: 'Toscana (DOP)',
    tint: 'sage',
    line: 'What grows together goes together.',
    why: 'Bright cherry fruit and fresh acidity cut through a firm, nutty sheep’s milk cheese. A Tuscan classic for a reason.',
    tip: 'Pecorino means sheep’s milk cheese: the name comes from pecora, Italian for sheep.',
    sources: [],
  },
  {
    slug: 'hunter-semillon-goats-cheese',
    wine: 'Hunter Valley semillon', grape: 'Semillon', wineStyle: 'White', wineRegion: 'Hunter Valley, NSW', wineCountry: 'Australia',
    cheese: 'Fresh goat’s cheese', milk: 'Goat', cheeseStyle: 'Fresh', cheeseOrigin: 'Anywhere',
    tint: 'med',
    line: 'Crisp meets tang, and both get better.',
    why: 'Crisp, citrusy acidity meets the tang of a fresh chèvre, and each one lifts the other.',
    tip: 'Serve the wine well chilled and the cheese just cool, not fridge-cold.',
    sources: [],
  },
  {
    slug: 'langhe-nebbiolo-parmigiano-reggiano',
    wine: 'Langhe Nebbiolo', grape: 'Nebbiolo', wineStyle: 'Red', wineRegion: 'Langhe, Piemonte', wineCountry: 'Italy',
    cheese: 'Parmigiano Reggiano', milk: 'Cow', cheeseStyle: 'Hard', cheeseOrigin: 'Emilia-Romagna and Lombardia (DOP)',
    tint: 'sage',
    line: 'Tannin, roses and a savoury crunch.',
    why: 'Firm tannin and rose-petal aromatics meet the savoury crunch of a well-aged Parmigiano. The cheese softens the grip; the wine cleans the palate.',
    tip: 'Every Parmigiano Reggiano is matured for at least 12 months, and the label on a wedge tells you how long yours had.',
    sources: [
      { label: 'Consorzio del Formaggio Parmigiano Reggiano: FAQ (minimum maturation 12 months)', url: 'https://www.parmigianoreggiano.com/faq' },
    ],
  },
  {
    slug: 'passito-di-pantelleria-gorgonzola-piccante',
    wine: 'Passito di Pantelleria', grape: 'Zibibbo', wineStyle: 'Dessert', wineRegion: 'Pantelleria, Sicilia', wineCountry: 'Italy',
    cheese: 'Gorgonzola piccante', milk: 'Cow', cheeseStyle: 'Blue', cheeseOrigin: 'Piemonte and Lombardia (DOP)',
    tint: 'lilac',
    line: 'Apricot-sweet against sharp and salty.',
    why: 'An apricot-sweet wine made from sun-dried grapes, against a sharp, salty blue. Opposites, and the best way to finish a board.',
    tip: 'Piccante is the older, firmer, sharper style of Gorgonzola; dolce is the softer, creamier one.',
    sources: [
      { label: 'Regione Siciliana: Pantelleria DOC production rules', url: 'https://www.regione.sicilia.it/sites/default/files/2023-12/pantelleria%20sinottico%20retifica%2012112022%20%20%284%29%20%281%29.pdf' },
      { label: 'Consorzio per la Tutela del Formaggio Gorgonzola, via Google Arts & Culture', url: 'https://artsandculture.google.com/exhibit/gQde7rka' },
    ],
  },
  {
    slug: 'lambrusco-parmigiano-reggiano',
    wine: 'Lambrusco di Sorbara', grape: 'Lambrusco', wineStyle: 'Sparkling red', wineRegion: 'Modena, Emilia-Romagna', wineCountry: 'Italy',
    cheese: 'Parmigiano Reggiano', milk: 'Cow', cheeseStyle: 'Hard', cheeseOrigin: 'Emilia-Romagna and Lombardia (DOP)',
    tint: 'blush',
    line: 'Neighbours in Emilia, best friends on the board.',
    why: 'Bubbles and bright acidity scrub away the richness of the cheese, and the cheese turns the wine’s red fruit savoury. Emilia’s own answer to aperitivo.',
    tip: 'Parmigiano Reggiano is made from just milk, salt and rennet. No additives.',
    sources: [
      { label: 'Consorzio del Formaggio Parmigiano Reggiano: FAQ (ingredients)', url: 'https://www.parmigianoreggiano.com/faq' },
    ],
  },
  {
    slug: 'vermentino-pecorino-sardo',
    wine: 'Vermentino di Sardegna', grape: 'Vermentino', wineStyle: 'White', wineRegion: 'Sardegna', wineCountry: 'Italy',
    cheese: 'Pecorino Sardo dolce', milk: 'Sheep', cheeseStyle: 'Semi-firm', cheeseOrigin: 'Sardegna (DOP)',
    tint: 'med',
    line: 'An island pairing the locals would sign off on.',
    why: 'A salty, herby white beside a young, milky sheep’s cheese from the same island. Pure Mediterranean.',
    tip: 'Pecorino Sardo comes in two styles: dolce (young and mild) and maturo (aged and firmer).',
    sources: [
      { label: 'ONAF product sheet citing the Consorzio Pecorino Sardo DOP (styles and recommended wines)', url: 'https://www.onaf.it/uploads/public/11796_pecorino-sardo.pdf' },
    ],
  },
  {
    slug: 'clare-riesling-taleggio',
    wine: 'Clare Valley riesling', grape: 'Riesling', wineStyle: 'White', wineRegion: 'Clare Valley, SA', wineCountry: 'Australia',
    cheese: 'Taleggio', milk: 'Cow', cheeseStyle: 'Washed rind', cheeseOrigin: 'Lombardia and neighbours (DOP)',
    tint: 'med',
    line: 'Lime-sharp wine, a cheese that smells louder than it tastes.',
    why: 'Bone-dry, limey riesling slices through a soft washed-rind cheese and leaves the mouth fresh for the next bite.',
    tip: 'A washed-rind cheese is rubbed with brine as it ages. That’s where the orange rind and the aroma come from.',
    sources: [
      { label: 'Consorzio Tutela Taleggio, via Google Arts & Culture (whole cow’s milk, raw or pasteurised)', url: 'https://artsandculture.google.com/story/ywXhQcxDjB4A8A' },
    ],
  },
  {
    slug: 'margaret-river-chardonnay-comte',
    wine: 'Margaret River chardonnay', grape: 'Chardonnay', wineStyle: 'White', wineRegion: 'Margaret River, WA', wineCountry: 'Australia',
    cheese: 'Comté', milk: 'Cow', cheeseStyle: 'Firm', cheeseOrigin: 'Jura, France (AOP)',
    tint: 'med',
    line: 'Nutty meets nutty, from opposite ends of the earth.',
    why: 'A rich, textured chardonnay and a nutty, raw-milk mountain cheese share the same toasty notes, so they meet in the middle.',
    tip: 'Comté is made only from raw milk and matures for at least four months; many wheels get much longer.',
    sources: [
      { label: 'Comté interprofession: press kit (raw milk, minimum four months’ maturing)', url: 'https://comte.com/documents/dossier-de-presse-comte-2015' },
    ],
  },
  {
    slug: 'rutherglen-muscat-gorgonzola-dolce',
    wine: 'Rutherglen Muscat', grape: 'Muscat à Petits Grains Rouge', wineStyle: 'Fortified', wineRegion: 'Rutherglen, VIC', wineCountry: 'Australia',
    cheese: 'Gorgonzola dolce', milk: 'Cow', cheeseStyle: 'Blue', cheeseOrigin: 'Piemonte and Lombardia (DOP)',
    tint: 'lilac',
    line: 'Toffee, raisins and a creamy blue.',
    why: 'A rich, raisiny fortified from north-east Victoria, and the soft, gentle style of Gorgonzola. Australia and Italy on one spoon.',
    tip: 'Rutherglen Muscat is made from one grape, Muscat à Petits Grains Rouge, known locally as Brown Muscat.',
    sources: [
      { label: 'Wine Australia: Rutherglen (grape variety and classification)', url: 'https://www.wineaustralia.com/whats-happening/Stories-of-Australian-Wine/October-2016/Rutherglen' },
    ],
  },
  {
    slug: 'tasmanian-sparkling-brie',
    wine: 'Tasmanian sparkling', grape: 'Chardonnay and pinot noir', wineStyle: 'Sparkling', wineRegion: 'Tasmania', wineCountry: 'Australia',
    cheese: 'Brie', milk: 'Cow', cheeseStyle: 'Bloomy rind', cheeseOrigin: 'Anywhere',
    tint: 'med',
    line: 'Bubbles are the best knife for a creamy cheese.',
    why: 'Fine bubbles and crisp acidity cut straight through a buttery, bloomy-rind cheese. Easy, festive, and it pleases everyone.',
    tip: 'Yes, you can eat the white rind on brie.',
    sources: [],
  },
  {
    slug: 'sancerre-crottin-de-chavignol',
    wine: 'Sancerre', grape: 'Sauvignon blanc', wineStyle: 'White', wineRegion: 'Sancerre, Loire', wineCountry: 'France',
    cheese: 'Crottin de Chavignol', milk: 'Goat', cheeseStyle: 'Fresh', cheeseOrigin: 'Sancerrois, Loire (AOP)',
    tint: 'med',
    line: 'Same hillsides, same table, for centuries.',
    why: 'A flinty, citrusy white and a small, tangy goat’s cheese from the villages around Sancerre. The textbook case of what grows together going together.',
    tip: 'Crottin de Chavignol is made from whole, raw goat’s milk. Young ones are soft and milky; older ones firm up and turn nutty.',
    sources: [
      { label: 'INAO: Crottin de Chavignol / Chavignol AOP product sheet', url: 'https://www.inao.gouv.fr/node/5960/printable/pdf' },
    ],
  },
  {
    slug: 'sauternes-roquefort',
    wine: 'Sauternes', grape: 'Sémillon and sauvignon blanc', wineStyle: 'Dessert', wineRegion: 'Sauternes, Bordeaux', wineCountry: 'France',
    cheese: 'Roquefort', milk: 'Sheep', cheeseStyle: 'Blue', cheeseOrigin: 'Roquefort-sur-Soulzon, Aveyron (AOP)',
    tint: 'lilac',
    line: 'Honey and salt: the original sweet-and-blue.',
    why: 'Golden, honeyed sweetness against a salty, tangy sheep’s milk blue. The classic contrast behind pouring sweet wine with blue cheese.',
    tip: 'Every Roquefort is ripened in the natural caves under Roquefort-sur-Soulzon, in the Combalou rockfall.',
    sources: [
      { label: 'INAO: Roquefort AOP single document (ripening in the Combalou caves)', url: 'https://extranet.inao.gouv.fr/fichier/DUEPNORoquefort-251119.pdf' },
    ],
  },
  {
    slug: 'rioja-manchego',
    wine: 'Rioja', grape: 'Tempranillo', wineStyle: 'Red', wineRegion: 'Rioja', wineCountry: 'Spain',
    cheese: 'Manchego', milk: 'Sheep', cheeseStyle: 'Firm', cheeseOrigin: 'La Mancha (DOP)',
    tint: 'blush',
    line: 'Spain’s favourite double act.',
    why: 'Savoury red fruit and gentle oak beside a firm, nutty sheep’s cheese. Easy, generous and always welcome on the board.',
    tip: 'Manchego can only be made from the milk of Manchega sheep, and it is aged from 30 or 60 days up to two years, depending on size.',
    sources: [
      { label: 'UK Government: Queso Manchego PDO specification', url: 'https://assets.publishing.service.gov.uk/media/6682d6645b0d63b556a4b56f/Queso_Manchego_DOP_20.pdf' },
    ],
  },
  {
    slug: 'port-stilton',
    wine: 'Vintage port', grape: 'Touriga Nacional and friends', wineStyle: 'Fortified', wineRegion: 'Douro', wineCountry: 'Portugal',
    cheese: 'Stilton', milk: 'Cow', cheeseStyle: 'Blue', cheeseOrigin: 'Derbyshire, Leicestershire and Nottinghamshire (PDO)',
    tint: 'lilac',
    line: 'Christmas in a glass and a crust.',
    why: 'Rich, dark-fruited port and a creamy, crumbly English blue. Sweetness, salt and a lot of tradition.',
    tip: 'Stilton can only be made in three English counties, from pasteurised local cow’s milk.',
    sources: [
      { label: 'UK Government: Stilton PDO specification', url: 'https://assets.publishing.service.gov.uk/media/5fd3677c8fa8f54d564af06b/pfn-stilton-cheese.pdf' },
    ],
  },
  {
    slug: 'central-otago-pinot-gruyere',
    wine: 'Central Otago pinot noir', grape: 'Pinot noir', wineStyle: 'Red', wineRegion: 'Central Otago', wineCountry: 'New Zealand',
    cheese: 'Le Gruyère', milk: 'Cow', cheeseStyle: 'Firm', cheeseOrigin: 'Western Switzerland (AOP)',
    tint: 'blush',
    line: 'Mountain wine, mountain cheese.',
    why: 'Bright cherry fruit and silky tannin meet a nutty, savoury mountain cheese. Light enough not to bully it, fresh enough to keep you going back.',
    tip: 'Le Gruyère AOP is made only from raw cow’s milk and can be sold from five months old; Réserve is aged ten months or more.',
    sources: [
      { label: 'Interprofession du Gruyère: characteristics', url: 'https://gruyere.com/en/characteristics' },
      { label: 'Interprofession du Gruyère: the eight stages of production (Réserve from 10 months)', url: 'https://gruyere.com/en/the-8-stages-of-production' },
    ],
  },
];

// First in The Board: give an item siteFrom: 'YYYY-MM-DD' and it reaches subscribers first, then the site
// from that date (it appears at the first build on or after it). upcomingPairings lists the held-back ones.
const today = new Date().toISOString().slice(0, 10);
export const pairings = allPairings.filter((x) => !x.siteFrom || x.siteFrom <= today);
export const upcomingPairings = allPairings.filter((x) => x.siteFrom && x.siteFrom > today);

export const tints = {
  blush: { bg: '#F3DAD4', accent: '#7B1E34', label: '#7A5E61', rule: '#E3BDB5' },
  sage: { bg: '#E2E6D3', accent: '#56632F', label: '#66705A', rule: '#C9D0B6' },
  med: { bg: '#D6E4EE', accent: '#2F5D7C', label: '#4E6577', rule: '#B9CCDA' },
  lilac: { bg: '#E4DCE8', accent: '#5A2D4F', label: '#6E5E74', rule: '#CDBFD3' },
};
