// Places: cheese and wine you can visit, around the world.
// Rule: a place is listed only if it is open to visitors, run by the maker or a recognised body
// (a consortium, a regional enoteca, a UNESCO-listed site, an official cheese market), and checked on
// its official site. We never store opening hours or prices: they change, so we link to the official site.
// Pins are approximate; use the official site for directions. Checked 2 December 2026.
//
// kind: cheese | wine | both
// visit: tour (guided or self-guided visit), tasting, museum, market, landscape (a region to explore)
// pairings: Pairing Index slugs. styles: wine styles from catalogue.js.

const allPlaces = [
  // ── Italy
  { id: 'parmigiano-reggiano-dairies', name: 'Parmigiano Reggiano dairies', country: 'Italy', region: 'Emilia-Romagna and Mantova', kind: 'cheese', visit: ['tour', 'tasting'], lat: 44.698, lng: 10.631,
    what: 'Watch the cheesemakers at work in a working dairy, then taste Parmigiano Reggiano at different ages. Dairies across the production area open their doors, and the Consortium runs the bookings.',
    why: 'Visits are booked through the Parmigiano Reggiano Consortium, the body that protects the PDO.',
    tip: 'Go early: the cheese is made in the morning.',
    url: 'https://www.parmigianoreggiano.com/dairies-visit-tasting',
    sources: [{ label: 'Parmigiano Reggiano Consortium: a visit and a tasting', url: 'https://parmigianoreggiano.com/dairies-visit-tasting' }, { label: 'Comune di Modena tourism: visit a dairy', url: 'https://turismo.comune.modena.it/en/discover-modena/land-of-flavors/dairies' }],
    pairings: ['langhe-nebbiolo-parmigiano-reggiano', 'lambrusco-parmigiano-reggiano'], styles: ['red-light'] },
  { id: 'grinzane-cavour', name: 'Castello di Grinzane Cavour', country: 'Italy', region: 'Langhe, Piemonte', kind: 'wine', visit: ['museum', 'tasting'], lat: 44.654, lng: 7.992,
    what: 'An 11th-century castle in the Langhe vineyards, home to the Langhe Museum and the Enoteca Regionale Piemontese Cavour, with an open-air vineyard museum outside.',
    why: 'Part of the UNESCO World Heritage Vineyard Landscape of Piedmont: Langhe-Roero and Monferrato (2014). The Enoteca opened in 1967, the first in Piemonte.',
    tip: 'The castle closes for a winter break, so check the official site before you go.',
    url: 'https://www.castellogrinzane.com/en/',
    sources: [{ label: 'Castello di Grinzane Cavour (official)', url: 'https://www.castellogrinzane.com/en/the-castle/' }, { label: 'Italia.it: Castello di Grinzane Cavour', url: 'https://italia.it/en/piedmont/cuneo/castello-di-grinzane-cavour' }],
    pairings: ['langhe-nebbiolo-parmigiano-reggiano'], styles: ['red-bold'] },
  { id: 'prosecco-hills', name: 'The Prosecco Hills of Conegliano and Valdobbiadene', country: 'Italy', region: 'Treviso, Veneto', kind: 'wine', visit: ['landscape', 'tasting'], lat: 45.9, lng: 12.1,
    what: 'Steep, terraced hills between Conegliano and Valdobbiadene, threaded by the 90 km Strada del Prosecco and dotted with wineries that welcome visitors.',
    why: 'A UNESCO World Heritage cultural landscape since 2019. The Strada del Prosecco, set up in 1966, was the first wine road recognised in Italy.',
    tip: 'Base yourself in one village and explore by e-bike or with a driver.',
    url: 'https://www.italia.it/en/veneto/things-to-do/discover-the-prosecco-hills',
    sources: [{ label: 'Italia.it: discover the Prosecco Hills', url: 'https://www.italia.it/en/veneto/things-to-do/discover-the-prosecco-hills' }, { label: 'Italia.it: the Strada del Prosecco', url: 'https://www.italia.it/it/veneto/cosa-fare/viaggio-tra-le-colline-del-prosecco' }],
    pairings: [], styles: ['sparkling'] },

  // ── Australia
  { id: 'bruny-island-cheese', name: 'Bruny Island Cheese Co.', country: 'Australia', region: 'Bruny Island, Tasmania', kind: 'cheese', visit: ['tasting'], lat: -43.229, lng: 147.356,
    what: 'A cheesemaker and brewery at Great Bay, with a cellar door where you can taste the cheeses and beers, see cheese being made and book a sit-down tasting.',
    why: 'Listed as a dairy destination by Dairy Australia and by Tourism Tasmania.',
    tip: 'It’s a ferry ride from Kettering, so allow a full day.',
    url: 'https://brunyislandcheese.com.au/visitus',
    sources: [{ label: 'Bruny Island Cheese Co.: visit us (official)', url: 'https://brunyislandcheese.com.au/visitus' }, { label: 'Dairy Australia: dairy destinations', url: 'https://www.dairy.com.au/promotion/dairy-destinations/bruny-island-cheese-co' }],
    pairings: [], styles: ['sparkling', 'red-light'] },
  { id: 'pyengana-dairy', name: 'Pyengana Dairy', country: 'Australia', region: 'North-east Tasmania', kind: 'cheese', visit: ['tasting'], lat: -41.29, lng: 148.01,
    what: 'A farm dairy in the Pyengana Valley making traditional cloth-matured cheddar, with a farm-gate café where you can taste the cheese and see it being made.',
    why: 'Listed as a dairy destination by Dairy Australia, for award-winning cheddar made on the farm.',
    tip: 'Pair it with a walk to St Columba Falls, just up the road.',
    url: 'https://pyenganadairy.com.au/pages/visit',
    sources: [{ label: 'Dairy Australia: Pyengana Dairy', url: 'https://www.dairy.com.au/promotion/dairy-destinations/pyengana-dairy' }, { label: 'Discover Tasmania: Pyengana Dairy Company', url: 'https://www.discovertasmania.com.au/food-and-drink/pyenganadairycompany' }],
    pairings: ['barossa-shiraz-aged-cheddar'], styles: ['red-bold'] },
  { id: 'seppeltsfield', name: 'Seppeltsfield', country: 'Australia', region: 'Barossa, South Australia', kind: 'wine', visit: ['tour', 'tasting'], lat: -34.487, lng: 138.919,
    what: 'A historic Barossa estate whose 1878 Centennial Cellar holds a barrel of Para Tawny from every vintage since 1878. Tours finish with a taste of the 100-year-old wine.',
    why: 'Its 100 Year Old Para Vintage Tawny was the first wine inducted into the James Halliday Hall of Fame.',
    tip: 'Tours of the Centennial Cellar book out, so reserve ahead.',
    url: 'https://seppeltsfield.com.au/tour-discover-2/daily-tours-tastings/',
    sources: [{ label: 'Seppeltsfield: the Centennial Cellar (official)', url: 'https://seppeltsfield.com.au/centennial-cellar-birthplace-of-para/' }, { label: 'Seppeltsfield: 175th anniversary and Halliday Hall of Fame (official)', url: 'https://seppeltsfield.com.au/seppeltsfield-travels-back-in-time-to-honour-its-175th-anniversary/' }],
    pairings: ['rutherglen-muscat-gorgonzola-dolce'], styles: ['fortified'] },

  // ── France
  { id: 'roquefort-societe', name: 'Caves Roquefort Société', country: 'France', region: 'Roquefort-sur-Soulzon, Aveyron', kind: 'cheese', visit: ['tour', 'tasting'], lat: 43.975, lng: 2.993,
    what: 'The natural caves where Roquefort Société is still ripened. Guided visits go down through the levels of the caves and end with a tasting of three Roqueforts.',
    why: 'A working site for Roquefort AOP, welcoming more than 100,000 visitors a year, listed by the Occitanie and Aveyron tourist boards.',
    tip: 'Take a jumper: the caves stay cool all year.',
    url: 'https://www.roquefort-societe.com/the-caves',
    sources: [{ label: 'Roquefort Société: visit the caves (official)', url: 'https://www.roquefort-societe.com/the-caves' }, { label: 'Tourisme Occitanie: Caves Roquefort Société', url: 'https://www.tourisme-occitanie.com/fr/fiche/activite/visite-guidee-des-caves-de-roquefort-societe-roquefort-sur-soulzon_TFOASCCRTL1687417366/' }],
    pairings: ['sauternes-roquefort'], styles: ['sweet'] },
  { id: 'maison-du-comte', name: 'Maison du Comté', country: 'France', region: 'Poligny, Jura', kind: 'cheese', visit: ['museum', 'tasting'], lat: 46.834, lng: 5.709,
    what: 'An immersive visitor centre on Comté, from the farm to the fruitière to the maturing cellar, ending in a tasting. It’s the starting point for the Routes du Comté.',
    why: 'Run by the Comté interprofessional committee in Poligny, and labelled a Site Remarquable du Goût.',
    tip: 'Ask about the Comté and Jura wine workshops in summer.',
    url: 'https://en.montagnes-du-jura.fr/sit/maison-du-comte-4',
    sources: [{ label: 'Comté (CIGC) press pack: the new Maison du Comté', url: 'https://comte.com/documents/dossier-presse-maison-du-comte' }, { label: 'Jura Tourisme: Poligny and the Maison du Comté', url: 'https://www.jura-tourism.com/vivre-le-jura/visiter/villes-et-villages/poligny/' }],
    pairings: ['margaret-river-chardonnay-comte'], styles: ['white-rich'] },
  { id: 'avenue-de-champagne', name: 'Avenue de Champagne', country: 'France', region: 'Épernay, Champagne', kind: 'wine', visit: ['landscape', 'tour', 'tasting'], lat: 49.042, lng: 3.96,
    what: 'A 1.5 km avenue of Champagne houses, with millions of bottles in chalk cellars beneath it. Many houses offer cellar visits and tastings, and the tourist office runs guided walks.',
    why: 'Part of the UNESCO World Heritage site Champagne Hillsides, Houses and Cellars (2015).',
    tip: 'Book cellar visits ahead, especially at weekends.',
    url: 'https://www.epernay-tourisme.com/en/discover/epernay-tourisme-com-en-avenue-de-champagne/',
    sources: [{ label: 'Champagne UNESCO mission: Avenue de Champagne', url: 'https://champagne-patrimoinemondial.org/en/decouvrir/avenue-de-champagne-epernay' }, { label: 'Épernay Tourisme: Avenue de Champagne', url: 'https://www.epernay-tourisme.com/en/discover/epernay-tourisme-com-en-avenue-de-champagne/' }],
    pairings: ['tasmanian-sparkling-brie'], styles: ['sparkling'] },
  { id: 'cite-du-vin', name: 'La Cité du Vin', country: 'France', region: 'Bordeaux', kind: 'wine', visit: ['museum', 'tasting'], lat: 44.862, lng: -0.55,
    what: 'A cultural centre devoted to wine around the world, with a permanent exhibition of 18 spaces and a glass of wine in the rooftop Belvedere included in the ticket.',
    why: 'A major cultural venue on Bordeaux’s riverside, listed by the Bordeaux tourist office.',
    tip: 'Tram B stops right outside.',
    url: 'https://www.bordeaux-tourism.co.uk/cultural-heritage/cite-du-vin.html',
    sources: [{ label: 'Bordeaux Tourism: La Cité du Vin', url: 'https://www.bordeaux-tourism.co.uk/cultural-heritage/cite-du-vin.html' }, { label: 'Bordeaux Tourism: the permanent exhibition', url: 'https://www.bordeaux-tourism.co.uk/events/permanent-exhibition-cite-du-vin.html' }],
    pairings: ['sauternes-roquefort'], styles: ['red-bold', 'sweet'] },

  // ── Rest of Europe
  { id: 'vivanco', name: 'Vivanco Museum of Wine Culture', country: 'Spain', region: 'Briones, La Rioja', kind: 'wine', visit: ['museum', 'tour', 'tasting'], lat: 42.545, lng: -2.784,
    what: 'A museum of wine culture at the Vivanco winery, set among vineyards, with permanent exhibitions, a tasting room and a collection of vines from wine regions around the world.',
    why: 'Listed by Spain’s official tourism board.',
    tip: 'Pair it with a walk through medieval Briones next door.',
    url: 'https://www.spain.info/en/places-of-interest/vivanco-wine-culture-museum/',
    sources: [{ label: 'Spain.info: Vivanco Wine Culture Museum', url: 'https://www.spain.info/es/lugares-interes/museo-vivanco-cultura-vino/' }],
    pairings: ['rioja-manchego'], styles: ['red-bold'] },
  { id: 'grahams-lodge', name: 'Graham’s Port Lodge', country: 'Portugal', region: 'Vila Nova de Gaia, Porto', kind: 'wine', visit: ['tour', 'tasting'], lat: 41.138, lng: -8.625,
    what: 'The 1890 lodge where Graham’s ports are aged, on the hill above the Douro across from Porto. Every visit is a guided tour with a port tasting.',
    why: 'A working port lodge, visited on the producer’s own tours.',
    tip: 'Visits need a booking; the view of Porto is the bonus.',
    url: 'https://www.grahams-port.com/1890-lodge',
    sources: [{ label: 'Graham’s: visit and tastings (official)', url: 'https://www.grahams-port.com/1890-lodge' }, { label: 'Graham’s: visit us (official)', url: 'https://grahams-port.com/visit-us' }],
    pairings: ['port-stilton'], styles: ['fortified'] },
  { id: 'maison-du-gruyere', name: 'La Maison du Gruyère', country: 'Switzerland', region: 'Pringy-Gruyères, Fribourg', kind: 'cheese', visit: ['tour', 'tasting'], lat: 46.584, lng: 7.075,
    what: 'A show dairy at the foot of Gruyères, where you watch Le Gruyère AOP being made in copper vats from the gallery, then taste it at three ages.',
    why: 'A demonstration dairy since 1969, supplied by local farmers, and listed by Switzerland Tourism.',
    tip: 'Cheese is made in the morning, so arrive early, then walk up to the castle.',
    url: 'https://www.lamaisondugruyere.ch',
    sources: [{ label: 'Switzerland Tourism: La Maison du Gruyère', url: 'https://www.myswitzerland.com/en-ch/experiences/la-maison-du-gruyere-aop/' }, { label: 'La Maison du Gruyère: presentation (official)', url: 'https://www.lamaisondugruyere.ch/wp-content/uploads/2022/07/La-Maison-du-Gruyere_Presentation_E.pdf' }],
    pairings: ['central-otago-pinot-gruyere'], styles: ['white-rich', 'red-light'] },
  { id: 'alkmaar-cheese-market', name: 'Alkmaar Cheese Market', country: 'Netherlands', region: 'Alkmaar, North Holland', kind: 'cheese', visit: ['market'], lat: 52.633, lng: 4.75,
    what: 'The traditional cheese market on the Waagplein, with the cheese carriers’ guild hauling wheels on barrows to the historic weigh house.',
    why: 'The official market, the oldest and largest in the Netherlands. It runs on Friday mornings from the last Friday of March to the last Friday of September.',
    tip: 'It’s about 35 minutes by train from Amsterdam.',
    url: 'https://www.kaasmarkt.nl/en',
    sources: [{ label: 'Kaasmarkt Alkmaar: visit the cheese market (official)', url: 'https://www.kaasmarkt.nl/en/visit-the-cheese-market/' }, { label: 'Kaasmarkt Alkmaar: the course of a market (official)', url: 'https://www.kaasmarkt.nl/en-gb/the-course-of-a-cheese-market' }],
    pairings: [], styles: [], seasonal: 'Fridays, late March to late September' },
  { id: 'rakoczi-cellar', name: 'Rákóczi Cellar', country: 'Hungary', region: 'Tokaj', kind: 'wine', visit: ['tour', 'tasting'], lat: 48.124, lng: 21.41,
    what: 'A medieval cellar in the town of Tokaj, among the region’s historic cellars, where you can descend for a guided tasting of Tokaj wines.',
    why: 'Named in the UNESCO World Heritage nomination of the Tokaj Wine Region Historic Cultural Landscape (inscribed 2002).',
    tip: 'Stay the night: the cellar rows in nearby villages are worth a slow look.',
    url: 'https://whc.unesco.org/en/list/1063',
    sources: [{ label: 'UNESCO World Heritage: Tokaj Wine Region', url: 'https://whc.unesco.org/en/list/1063' }, { label: 'World Heritage nomination file (Rákóczi Wine-Cellar named)', url: 'https://www.scribd.com/document/700858046/Tokaj2' }],
    pairings: [], styles: ['sweet'] },

  // ── The rest of the world
  { id: 'gibbston-valley', name: 'Gibbston Valley', country: 'New Zealand', region: 'Central Otago', kind: 'both', visit: ['tour', 'tasting'], lat: -45.018, lng: 168.946,
    what: 'A Central Otago winery with a cellar door, tours of New Zealand’s largest wine cave, and a cheesery making its own cheeses next door.',
    why: 'Listed by New Zealand Winegrowers, and one of the region’s pioneering wineries.',
    tip: 'It’s on the main road from Queenstown, so hire bikes or book a tour.',
    url: 'https://nzwine.com/en/winery/gibbston-valley',
    sources: [{ label: 'New Zealand Wine: Gibbston Valley', url: 'https://nzwine.com/en/winery/gibbston-valley' }],
    pairings: ['central-otago-pinot-gruyere'], styles: ['red-light'] },
  { id: 'fairview', name: 'Fairview Wine & Cheese', country: 'South Africa', region: 'Paarl, Western Cape', kind: 'both', visit: ['tasting', 'tour'], lat: -33.772, lng: 18.924,
    what: 'A Paarl farm making both wine and cheese, with goat’s and cow’s milk cheeses tasted alongside its wines in the tasting room, and farm tours.',
    why: 'Named by South African Tourism as one of the best winelands cheese venues.',
    tip: 'Say hello to the goats’ tower.',
    url: 'https://www.fairview.co.za',
    sources: [{ label: 'South African Tourism: best winelands cheese venues', url: 'https://southafrica.net/uk/en/travel/article/best-winelands-cheese-venues' }, { label: 'Fairview: tours (official)', url: 'https://www.fairview.co.za/4wji' }],
    pairings: ['hunter-semillon-goats-cheese'], styles: ['white-crisp'] },
  { id: 'tillamook-creamery', name: 'Tillamook Creamery', country: 'United States', region: 'Tillamook, Oregon', kind: 'cheese', visit: ['tour', 'tasting'], lat: 45.48, lng: -123.844,
    what: 'A farmer-owned co-op’s creamery on the Oregon coast, with a free self-guided tour overlooking the cheesemaking and packing floors, and guided tastings you can book.',
    why: 'Run by the Tillamook County Creamery Association, and listed by Travel Oregon.',
    tip: 'Go mid-week to beat the summer crowds.',
    url: 'https://www.tillamook.com/visit-us/creamery',
    sources: [{ label: 'Tillamook: factory tour (official)', url: 'https://tillamook.com/cheese-factory/factory-tour.html' }, { label: 'Travel Oregon: Tillamook Creamery', url: 'https://traveloregon.com/things-to-do/eat-drink/artisan-producers/tillamook-creamery/' }],
    pairings: ['barossa-shiraz-aged-cheddar'], styles: ['red-bold'] },
];

// First in The Board: give an item siteFrom: 'YYYY-MM-DD' and it reaches subscribers first, then the site
// from that date (it appears at the first build on or after it). upcomingPlaces lists the held-back ones.
const today = new Date().toISOString().slice(0, 10);
export const places = allPlaces.filter((x) => !x.siteFrom || x.siteFrom <= today);
export const upcomingPlaces = allPlaces.filter((x) => x.siteFrom && x.siteFrom > today);

export const visitTypes = { tour: 'Tours', tasting: 'Tastings', museum: 'Museums', market: 'Markets', landscape: 'Regions to explore' };

export const slugify = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const placeCountries = [...new Set(places.map((p) => p.country))];
