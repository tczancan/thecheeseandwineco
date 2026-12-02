// Producers to know — award-backed only.
// Rule: a producer appears here only for a recent win at an independent, recognised award or competition,
// with the source linked. Nobody can pay to be listed. Review every year when new results land.
// Checked 2 December 2026.

const HALLIDAY_2027 = { label: 'Halliday Wine Companion Awards 2027 (via Time Out)', url: 'https://www.timeout.com/melbourne/news/this-victorian-vineyard-is-home-to-australias-best-wine-for-2026-082126' };
const GR_2027_ROSSO = { label: 'Gambero Rosso, Vini d’Italia 2027 special awards (via QuiFinanza)', url: 'https://quifinanza.it/lifestyle/food-economy/migliore-vino-rose-2027/1022739/' };
const GR_2027_BIANCO = { label: 'Gambero Rosso, Vini d’Italia 2027: Bianco dell’Anno (via QuiFinanza)', url: 'https://quifinanza.it/lifestyle/food-economy/miglior-vino-bianco-italiano-2027/' };
const GR_2027_BOLL = { label: 'Gambero Rosso, Vini d’Italia 2027: Bollicine dell’Anno (via Il Giorno)', url: 'https://www.ilgiorno.it/cronaca/gambero-rosso-lombardia-migliori-vini-yjxob0fl' };
const GR_2026_DOLCE = { label: 'Gambero Rosso: Vino da Meditazione dell’Anno, Vini d’Italia 2026', url: 'https://www.gamberorosso.it/notizie/vino/lina-santa-barbara-vino-dolce-dellanno-2026/' };
const AGDA_2026 = { label: 'Australian Grand Dairy Awards 2026 results (via North Coast Times)', url: 'https://nctimes.com.au/2026/11/27/lismores-norco-crowned-maker-of-australias-best-dairy-product/' };
const AGDA_2025 = { label: 'Australian Grand Dairy Awards 2025 (via Farm Online)', url: 'https://www.farmonline.com.au/story/9156799/record-wins-at-27th-australian-grand-dairy-awards/' };
const AGDA_2025_WM = { label: 'Australian Grand Dairy Awards 2025: Champion White Mould Cheese', url: 'https://www.yourhuntervalley.com.au/post/hunter-belle-dairy-co-wins-champion-white-mould-cheese' };
const WCA_2025 = { label: 'World Cheese Awards 2025 trophy winners (Guild of Fine Food)', url: 'https://gff.co.uk/world-cheese-awards-2025-trophy-winners/' };
const WCA_2026_IT = { label: 'World Cheese Awards 2026: Italian finalists (via Il Nord Est)', url: 'https://www.ilnordest.it/vivere-il-nord-est/sapori-e-territorio/world-cheese-awards-2026-veneto-super-gold-asiago-dop-rk8hc2wb' };
const WCA_2025_BARBI = { label: 'World Cheese Awards 2025: Caseificio dei Barbi (via 9colonne)', url: 'https://9colonne.it/573130/montalcino-pecorinos-shine-at-2025-world-cheese-awards' };
const AGDA_2024_BC = { label: 'Berrys Creek at the Australian Grand Dairy Awards (via South Gippsland Sentinel-Times)', url: 'https://www.sgst.com.au/cream-of-the-crop-for-berrys-creek-gourmet-cheese/' };
const ICDA_2026 = { label: 'International Cheese & Dairy Awards 2026 results', url: 'https://fromageroyale.com/cheese-awards/international-cheese-awards/2026' };

const DWWA_2026 = { label: 'Decanter World Wine Awards 2026: Best in Show, Top 50', url: 'https://www.decanter.com/decanter-awards/dwwa-judges/decanter-world-wine-awards-2026-best-in-show-top-50-wines/' };
const WCA_2026_CHAMP = { label: 'World Cheese Awards 2026: World Champion (via Euronews)', url: 'https://www.euronews.com/2026/11/19/french-comte-crowned-worlds-best-at-the-2026-world-cheese-awards' };
const WCA_2026_FINAL = { label: 'World Cheese Awards 2026: the 14 finalists (via Dissapore)', url: 'https://www.dissapore.com/notizie/il-campione-del-mondo-dei-formaggi-e-francese-ma-litalia-si-difende/' };
const WCA_2026_FINAL_ES = { label: 'World Cheese Awards 2026 finalists (via Supermarket Perimeter)', url: 'https://www.supermarketperimeter.com/articles/14765-french-comte-claims-top-honors-at-world-cheese-awards' };
const WCA_2026_IE = { label: 'World Cheese Awards 2026: Best Irish Cheese (via IrishCentral)', url: 'https://www.irishcentral.com/culture/food-drink/mount-leinster-clothbound-coolattin-cheddar' };

// Categories used by the tools.
export const wineCategories = {
  sparkling: 'Sparkling',
  'white-crisp': 'Crisp white',
  'white-rich': 'Rich white',
  rose: 'Rosé',
  'red-light': 'Lighter red',
  'red-bold': 'Bold red',
  sweet: 'Sweet',
  fortified: 'Fortified',
};
export const cheeseCategories = {
  bloomy: 'Soft, bloomy rind',
  washed: 'Washed rind',
  blue: 'Blue',
  firm: 'Firm and aged',
  'goat-sheep': 'Goat’s, sheep’s and buffalo milk',
  fresh: 'Fresh',
};

export const producers = [
  // ---- Wine, Australia (Halliday Wine Companion Awards 2027)
  { cat: 'sparkling', kind: 'wine', country: 'Australia', producer: 'House of Arras', region: 'Tasmania', product: 'EJ Carr Late Disgorged 30th Anniversary 2006', award: 'Sparkling Wine of the Year and Winery of the Year, Halliday Wine Companion 2027', source: HALLIDAY_2027 },
  { cat: 'white-crisp', kind: 'wine', country: 'Australia', producer: 'Best’s Wines', region: 'Great Western, VIC', product: 'Foudre Ferment Riesling 2025', award: 'Riesling of the Year, Halliday Wine Companion 2027', source: HALLIDAY_2027 },
  { cat: 'white-crisp', kind: 'wine', country: 'Australia', producer: 'Tyrrell’s Wines', region: 'Hunter Valley, NSW', product: 'Johnno’s Semillon 2025', award: 'Semillon of the Year, Halliday Wine Companion 2027', source: HALLIDAY_2027 },
  { cat: 'white-rich', kind: 'wine', country: 'Australia', producer: 'Kooyong', region: 'Mornington Peninsula, VIC', product: 'Faultline Single Block Chardonnay 2024', award: 'Chardonnay of the Year, Halliday Wine Companion 2027', source: HALLIDAY_2027 },
  { cat: 'rose', kind: 'wine', country: 'Australia', producer: 'Koomilya', region: 'McLaren Vale, SA', product: 'Mataro Rosé 2025', award: 'Rosé of the Year, Halliday Wine Companion 2027', source: HALLIDAY_2027 },
  { cat: 'red-light', kind: 'wine', country: 'Australia', producer: 'Hardys', region: 'Tasmania', product: 'Eileen Hardy Pinot Noir 2024', award: 'Pinot Noir of the Year, Halliday Wine Companion 2027', source: HALLIDAY_2027 },
  { cat: 'red-bold', kind: 'wine', country: 'Australia', producer: 'Jim Barry Wines', region: 'Clare Valley, SA', product: 'The Armagh Shiraz 2023', award: 'Shiraz of the Year, Halliday Wine Companion 2027', source: HALLIDAY_2027 },
  { cat: 'red-bold', kind: 'wine', country: 'Australia', producer: 'Xanadu Wines', region: 'Margaret River, WA', product: 'Reserve Cabernet Sauvignon 2023', award: 'Red Wine of the Year, Halliday Wine Companion 2027', source: HALLIDAY_2027 },
  { cat: 'sweet', kind: 'wine', country: 'Australia', producer: 'Dal Zotto Wines', region: 'King Valley, VIC', product: 'Vin Pretto 2015', award: 'Sweet Wine of the Year, Halliday Wine Companion 2027', source: HALLIDAY_2027 },
  { cat: 'fortified', kind: 'wine', country: 'Australia', producer: 'All Saints Estate', region: 'Rutherglen, VIC', product: 'Museum Muscadelle NV', award: 'Fortified Wine of the Year, Halliday Wine Companion 2027', source: HALLIDAY_2027 },

  // ---- Wine, Italy (Gambero Rosso, Vini d'Italia)
  { cat: 'sparkling', kind: 'wine', country: 'Italy', producer: 'Ferghettina', region: 'Franciacorta, Lombardia', product: 'Franciacorta Non Dosato 33 Riserva 2018', award: 'Bollicine dell’Anno, Gambero Rosso Vini d’Italia 2027', source: GR_2027_BOLL },
  { cat: 'white-crisp', kind: 'wine', country: 'Italy', producer: 'Cusumano', region: 'Etna, Sicilia', product: 'Alta Mora Arrigo Etna Bianco 2023', award: 'Bianco dell’Anno, Gambero Rosso Vini d’Italia 2027', source: GR_2027_BIANCO },
  { cat: 'rose', kind: 'wine', country: 'Italy', producer: 'Paltrinieri', region: 'Sorbara, Emilia-Romagna', product: 'Lambrusco di Sorbara Leclisse 2025', award: 'Rosato dell’Anno, Gambero Rosso Vini d’Italia 2027', source: GR_2027_ROSSO },
  { cat: 'red-bold', kind: 'wine', country: 'Italy', producer: 'Masciarelli', region: 'Abruzzo', product: 'Montepulciano d’Abruzzo Marina Cvetic San Martino Rosso Riserva 2022', award: 'Rosso dell’Anno, Gambero Rosso Vini d’Italia 2027', source: GR_2027_ROSSO },
  { cat: 'sweet', kind: 'wine', country: 'Italy', producer: 'Santa Barbara', region: 'Marche', product: 'Lina Passito 2023 (Verdicchio)', award: 'Vino da Meditazione dell’Anno, Gambero Rosso Vini d’Italia 2026', source: GR_2026_DOLCE },

  // ---- Cheese, Australia
  { cat: 'firm', kind: 'cheese', country: 'Australia', producer: 'Dellendale Creamery', region: 'Western Australia', product: 'Torndirrup Appenzelle', award: 'Grand Champion Cheese, Australian Grand Dairy Awards 2026', source: AGDA_2026 },
  { cat: 'firm', kind: 'cheese', country: 'Australia', producer: 'Bega Cheese', region: 'New South Wales', product: 'Heritage Vintage Reserve Cheddar', award: 'Champion Cheddar Cheese, Australian Grand Dairy Awards 2026 (and 2025)', source: AGDA_2026 },
  { cat: 'blue', kind: 'cheese', country: 'Australia', producer: 'Prom Country Cheese', region: 'South Gippsland, VIC', product: 'Inverloch Blue', award: 'Grand Champion Cheese, Australian Grand Dairy Awards 2025; Best Australian Cheese, World Cheese Awards 2025', source: [AGDA_2025, WCA_2025] },
  { cat: 'bloomy', kind: 'cheese', country: 'Australia', producer: 'Hunter Belle Dairy Co.', region: 'Hunter Valley, NSW', product: 'Briebelle', award: 'Champion White Mould Cheese, Australian Grand Dairy Awards 2025', source: AGDA_2025_WM },
  { cat: 'goat-sheep', kind: 'cheese', country: 'Australia', producer: 'Berrys Creek Gourmet Cheese', region: 'Gippsland, VIC', product: 'Riverine Blue', award: 'Champion Goat’s/Sheep’s/Buffalo Milk Cheese, Australian Grand Dairy Awards; Gold, Best Australian Blue, International Cheese & Dairy Awards 2026', source: [AGDA_2024_BC, ICDA_2026] },
  { cat: 'fresh', kind: 'cheese', country: 'Australia', producer: 'Real Dairy Australia', region: 'Wauchope, NSW', product: 'Riverside Dairy Queso Fresco', award: 'Champion Fresh Unripened Cheese, Australian Grand Dairy Awards 2026', source: AGDA_2026 },

  // ---- Cheese, Italy
  { cat: 'blue', kind: 'cheese', country: 'Italy', producer: 'Latteria Sociale di Cameri', region: 'Piemonte', product: 'Erborinato di Capra (goat’s milk blue)', award: 'Best Italian Cheese and World Final, World Cheese Awards 2026', source: WCA_2026_IT },
  { cat: 'goat-sheep', kind: 'cheese', country: 'Italy', producer: 'Latteria Sociale di Cameri', region: 'Piemonte', product: 'Erborinato di Capra (goat’s milk blue)', award: 'Best Italian Cheese and World Final, World Cheese Awards 2026', source: WCA_2026_IT },
  { cat: 'goat-sheep', kind: 'cheese', country: 'Italy', producer: 'Caseificio dei Barbi', region: 'Montalcino, Toscana', product: 'Cacio alla Presura (sheep’s milk)', award: 'Super Gold, World Cheese Awards 2025', source: WCA_2025_BARBI },
  { cat: 'firm', kind: 'cheese', country: 'Italy', producer: 'Parmigiano Reggiano (consortium team)', region: 'Emilia-Romagna and Lombardia', product: 'Parmigiano Reggiano 30–39 months', award: 'Best Italian Cheese, World Cheese Awards 2025', source: WCA_2025 },
  // ---- Wine, rest of the world (Decanter World Wine Awards 2026, Best in Show)
  { cat: 'sparkling', kind: 'wine', country: 'France', producer: 'Charles Collin', region: 'Champagne', product: 'Cuvée Charles Blanc de Blancs Brut 2012', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'sparkling', kind: 'wine', country: 'United Kingdom', producer: 'Balfour', region: 'Kent, England', product: 'Blanc de Blancs 2018 (magnum)', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'white-crisp', kind: 'wine', country: 'France', producer: 'Jean-Paul Balland', region: 'Sancerre, Loire', product: 'Grande Cuvée Sancerre 2023', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'white-crisp', kind: 'wine', country: 'New Zealand', producer: 'Rapaura Springs', region: 'Marlborough', product: 'Rohe Sauvignon Blanc, Blind River 2025', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'white-crisp', kind: 'wine', country: 'Spain', producer: 'Pazo Señorans', region: 'Rías Baixas', product: 'Selección de Añada Albariño 2015', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'white-crisp', kind: 'wine', country: 'South Africa', producer: 'Stellenbosch Reserve', region: 'Stellenbosch', product: 'Hangbrug Chenin Blanc 2025', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'white-rich', kind: 'wine', country: 'France', producer: 'Château Vitallis', region: 'Burgundy', product: 'Pouilly-Fuissé 1er Cru, Pouilly 2024', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'rose', kind: 'wine', country: 'France', producer: 'Château de L’Aumérade', region: 'Provence', product: 'Marie-Christine, Côtes de Provence Cru Classé 2025', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'red-light', kind: 'wine', country: 'France', producer: 'Georges Duboeuf', region: 'Beaujolais', product: 'Château des Capitans, Juliénas 2023', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'red-bold', kind: 'wine', country: 'Spain', producer: 'Condado de Haza', region: 'Ribera del Duero', product: 'Reserva 2021', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'red-bold', kind: 'wine', country: 'France', producer: 'Delas Frères', region: 'Rhône', product: 'Les Bessards, Hermitage 2023', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'red-bold', kind: 'wine', country: 'Argentina', producer: 'Rutini', region: 'Gualtallary, Mendoza', product: 'Single Vineyard Malbec 2023', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'red-bold', kind: 'wine', country: 'United States', producer: 'Clos du Val', region: 'Stags Leap District, California', product: 'Yettalil 2023', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'sweet', kind: 'wine', country: 'Hungary', producer: 'Oremus', region: 'Tokaj', product: 'Aszú 6 Puttonyos 2016', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'sweet', kind: 'wine', country: 'Greece', producer: 'Estate Argyros', region: 'Santorini', product: 'Vinsanto Late Release 2005', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'fortified', kind: 'wine', country: 'Portugal', producer: 'Cockburn’s', region: 'Douro', product: 'Quinta dos Canais Single Quinta Vintage Port 2018', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },
  { cat: 'fortified', kind: 'wine', country: 'Spain', producer: 'Valdespino', region: 'Jerez', product: 'Inocente Fino Sherry', award: 'Best in Show, Decanter World Wine Awards 2026', source: DWWA_2026 },

  // ---- Cheese, rest of the world (World Cheese Awards)
  { cat: 'firm', kind: 'cheese', country: 'France', producer: 'Fromageries Arnaud', region: 'Jura', product: 'Comté Fort des Rousses, 24 months', award: 'World Champion Cheese, World Cheese Awards 2026', source: WCA_2026_CHAMP },
  { cat: 'firm', kind: 'cheese', country: 'Switzerland', producer: 'Gourmino', region: 'Switzerland', product: 'Le Gruyère AOP Réserve', award: 'World final (top 14), World Cheese Awards 2026', source: WCA_2026_FINAL },
  { cat: 'firm', kind: 'cheese', country: 'Ireland', producer: 'Coolattin Cheddar', region: 'Ireland', product: 'Mount Leinster Clothbound', award: 'Best Irish Cheese, World Cheese Awards 2026', source: WCA_2026_IE },
  { cat: 'firm', kind: 'cheese', country: 'United States', producer: 'Murray’s Cheese', region: 'New York', product: 'Stockinghall', award: 'Best American Cheese, World Cheese Awards 2025', source: WCA_2025 },
  { cat: 'goat-sheep', kind: 'cheese', country: 'France', producer: 'Agour', region: 'Pyrenees', product: 'Ossau-Iraty', award: 'World final (top 14), World Cheese Awards 2026', source: WCA_2026_FINAL },
  { cat: 'goat-sheep', kind: 'cheese', country: 'Spain', producer: 'Food Manchegos', region: 'Spain', product: 'Queso de Oveja Viejo El Roble de Campollano', award: 'World final (top 14), World Cheese Awards 2026', source: WCA_2026_FINAL_ES },
];

// Normalise: every producer gets a `sources` array.
for (const p of producers) p.sources = Array.isArray(p.source) ? p.source : [p.source];
