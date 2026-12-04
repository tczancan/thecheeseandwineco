// Stock photos from Unsplash (Unsplash License), added 4 Dec 2026 to fill gaps where we have no photo of our own.
// Rules: no visible labels, logos, rind marks or recognisable people; captions credit the photographer and never say
// "Photo: The Cheese & Wine Co"; a place is named only when the Unsplash page states it; generic cheese photos are
// described as what they show, never as a named cheese they may not be. Files: /stock/<key>-1600.webp and -800.webp (4:3).
// Our own photos stay the lead (src/data/photos.js); these are for pairings and countries we haven't photographed.
export const stock = {
  'u-pecorino':        { alt: 'A wedge of aged sheep’s milk cheese on a wooden board', by: 'Samuele Pieretti', page: 'https://unsplash.com/photos/a-block-of-cheese-738SccVrnD8' },
  'u-firm-sliced':     { alt: 'A firm white cheese, part sliced, on a wooden board among leaves', by: 'Aleksey Melkomukov', page: 'https://unsplash.com/photos/a-piece-of-cheese-sitting-on-top-of-a-wooden-cutting-board-eDga64pa96A' },
  'u-fresh-goat':      { alt: 'Rounds of fresh white cheese ripening on a tray', by: 'Zoe Richardson', page: 'https://unsplash.com/photos/white-round-food-on-stainless-steel-tray-YFmkU2EOm-8' },
  'u-goat-rounds':     { alt: 'Rows of small round fresh cheeses on a ripening tray', by: 'Zoe Richardson', page: 'https://unsplash.com/photos/white-round-food-on-gray-tray-aglNvkFg06k' },
  'u-blue-figs-board': { alt: 'A wedge of blue cheese with figs and walnuts on a dark board', by: 'Jez Timms', page: 'https://unsplash.com/photos/bolognese-cheese-beside-herbs-gMW2NZ7JGrE' },
  'u-blue-figs':       { alt: 'A wedge of blue cheese beside a halved fig and grapes', by: 'Michele Blackwell', page: 'https://unsplash.com/photos/fruits-and-cheese-on-wooden-surface-vwPyPWuQAAk' },
  'u-blue-wedge':      { alt: 'A single wedge of blue cheese against a pale wall', by: 'Towfiqu barbhuiya', page: 'https://unsplash.com/photos/white-and-gray-star-ornament-Vr4GE2yTfjI' },
  'u-blue-brie-plate': { alt: 'Blue cheese and a soft white-rind cheese on a plate', by: 'Duskfall Crew', page: 'https://unsplash.com/photos/assortment-of-cheeses-including-blue-cheese-and-brie-wSVRe9kqRgU' },
  'u-brie-bread':      { alt: 'A soft white-rind cheese with rosemary, honey and bread', by: 'Marco Palumbo', page: 'https://unsplash.com/photos/cheese-bread-and-honey-on-a-wooden-board-1jlAsDAMhms' },
  'u-sheep-wedges':    { alt: 'Wedges of firm cheese fanned out on a wooden board with bread', by: 'olimpia campean', page: 'https://unsplash.com/photos/a-wooden-cutting-board-topped-with-slices-of-cheese-QL68rWbpODA' },
  'u-cellar-wheels':   { alt: 'Wheels of cheese ageing on wooden shelves in a cellar', by: 'Silke Liebig-Braunholz', page: 'https://unsplash.com/photos/a-large-number-of-cheeses-are-stacked-on-shelves-gW8WNdmGymA' },
  'u-douro':           { alt: 'Terraced vineyards above the Douro river', place: 'Douro Valley, Portugal', by: 'Rach Sam', page: 'https://unsplash.com/photos/a-large-body-of-water-surrounded-by-a-lush-green-hillside-53kK4Wmr4Cs' },
  'u-stellenbosch':    { alt: 'Rows of vines below a mountain peak', place: 'Stellenbosch, South Africa', by: 'Nenad Gataric', page: 'https://unsplash.com/photos/a-large-field-with-a-mountain-in-the-background-2GZvGZh4dJc' },
  'u-napa':            { alt: 'Vineyard rows and cypress trees below dry hills', place: 'Napa Valley, California', by: 'Lisha Riabinina', page: 'https://unsplash.com/photos/rows-of-plants-in-a-field-fxeLTfIhtj4' },
  'u-gruyeres':        { alt: 'Green pastures and mountains at sunset', place: 'Gruyères, Switzerland', by: 'Ryan Klaus', page: 'https://unsplash.com/photos/houses-on-green-grass-field-near-mountains-during-daytime-nhxmiJ7T5CM' },
  'u-loire':           { alt: 'The wide, shallow Loire river under a blue sky', place: 'Loire Valley, France', by: 'snap wander', page: 'https://unsplash.com/photos/a-river-running-through-a-lush-green-countryside-ANrMLkR8ARU' },
  'u-rioja-alavesa':   { alt: 'The Ebro looping around vineyards', place: 'Baños de Ebro, Rioja Alavesa, Spain', by: 'Pix Tresa', page: 'https://unsplash.com/photos/a-river-running-through-a-lush-green-countryside-hDSJA4D0-Ps' },
  'u-hungary-vines':   { alt: 'A hillside vineyard in winter', place: 'Lovászi, Hungary', by: 'Balint Miko', page: 'https://unsplash.com/photos/a-vineyard-in-the-middle-of-a-mountain-range-AEPupvZR-a0' },
  'u-amsterdam-wheels':{ alt: 'Round orange cheeses on wooden shelves', place: 'Amsterdam, Netherlands', by: 'Malcolm Broström', page: 'https://unsplash.com/photos/round-cheeses-arranged-on-wooden-shelves-5YjRIGv2WeE' },
};

// Which stock photo fills which gap.
export const pairingStock = {
  'barossa-shiraz-aged-cheddar': 'u-firm-sliced',
  'hunter-semillon-goats-cheese': 'u-fresh-goat',
  'passito-di-pantelleria-gorgonzola-piccante': 'u-blue-figs-board',
  'vermentino-pecorino-sardo': 'u-pecorino',
  'margaret-river-chardonnay-comte': 'u-cellar-wheels',
  'rutherglen-muscat-gorgonzola-dolce': 'u-blue-figs',
  'tasmanian-sparkling-brie': 'u-brie-bread',
  'sancerre-crottin-de-chavignol': 'u-goat-rounds',
  'sauternes-roquefort': 'u-blue-wedge',
  'rioja-manchego': 'u-sheep-wedges',
  'port-stilton': 'u-blue-brie-plate',
  // clare-riesling-taleggio: no suitable washed-rind photo yet.
};
export const countryStock = {
  France: 'u-loire', Spain: 'u-rioja-alavesa', Portugal: 'u-douro', Switzerland: 'u-gruyeres',
  Netherlands: 'u-amsterdam-wheels', Hungary: 'u-hungary-vines', 'South Africa': 'u-stellenbosch', 'United States': 'u-napa',
};
