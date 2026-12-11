// Cheese guides. Every line under `facts` and `keep` repeats its source; `tips` are our own opinion and say so on the page.
// Checked 11 December 2026. Re-check once a year.
const PR_FAQ = { label: 'Consorzio del Formaggio Parmigiano Reggiano: FAQ', url: 'https://www.parmigianoreggiano.com/faq' };
const GORG_AREA = { label: 'Consorzio per la Tutela del Formaggio Gorgonzola: production area', url: 'https://en.gorgonzola.com/production-area/' };
const GORG_MAKE = { label: 'Consorzio Gorgonzola: secrets of production and storage', url: 'https://en.gorgonzola.com/news/gorgonzola-pdo-secrets-of-production-and-storage/' };
const COMTE = { label: 'Comté interprofession (CIGC): press kit', url: 'https://comte.com/documents/dossier-de-presse-comte-2015' };
const MANCHEGO = { label: 'Queso Manchego PDO specification (UK Government copy)', url: 'https://assets.publishing.service.gov.uk/media/6682d6645b0d63b556a4b56f/Queso_Manchego_DOP_20.pdf' };
const PT = { label: 'Pecorino Toscano PDO single document (Australian Government DFAT copy)', url: 'https://www.dfat.gov.au/sites/default/files/132f.docx' };
const TAL = { label: 'Taleggio DOP production rules, 2022 (Regione Veneto copy)', url: 'https://elezioni2020.regione.veneto.it/documents/10701/13627319/Disc_Taleggio_dop_2022.pdf/2ad749ed-5dec-4c49-9fc6-3a54ee3ffa64' };
const STILTON = { label: 'Stilton PDO specification (UK Government)', url: 'https://assets.publishing.service.gov.uk/media/5fd3677c8fa8f54d564af06b/pfn-stilton-cheese.pdf' };
const DA_CHEDDAR = { label: 'Dairy Australia: cheddar and cheddar styles', url: 'https://www.dairy.com.au/products/cheese/cheddar-and-cheddar-styles' };

export const guides = [
  {
    id: 'parmigiano', slug: 'parmigiano-reggiano', name: 'Parmigiano Reggiano', tint: 'sage', home: 'Italy',
    kicker: 'Cow’s milk · Emilia-Romagna and Lombardia, Italy',
    intro: 'The cheese Italy grates over everything, and the one we’d happily eat in chunks on its own.',
    facts: [
      ['Where', 'Made only in the provinces of Parma, Reggio Emilia and Modena, in Bologna to the left of the Reno river, and in Mantova to the right of the Po.', PR_FAQ],
      ['What’s in it', 'Milk, salt and rennet. No additives and no preservatives.', PR_FAQ],
      ['Age', 'At least 12 months. The label on a wedge tells you how long yours had.', PR_FAQ],
      ['The rind', 'Edible, once it’s cleaned.', PR_FAQ],
    ],
    keep: [['Keep it in the fridge, between 4 and 8 °C, with as little air on it as possible: a container or food wrap. Don’t freeze it, especially in pieces.', PR_FAQ]],
    tips: ['Break it into rough chunks with a short, pointed knife rather than slicing it. The craggy edges are the point.', 'Save the cleaned rind for a minestrone.'],
  },
  {
    id: 'gorgonzola', slug: 'gorgonzola', name: 'Gorgonzola', tint: 'lilac', home: 'Italy',
    kicker: 'Cow’s milk blue · Piemonte and Lombardia, Italy',
    intro: 'Italy’s great blue, in two moods: soft and sweet, or firm and sharp.',
    facts: [
      ['Where', 'Piemonte (Novara, Vercelli, Cuneo, Biella, Verbano-Cusio-Ossola and the Casale Monferrato area) and Lombardia (Bergamo, Brescia, Como, Cremona, Lecco, Lodi, Milano, Monza, Pavia and Varese).', GORG_AREA],
      ['Milk', 'Pasteurised whole cow’s milk from the production area.', GORG_MAKE],
      ['Dolce', 'The sweet, creamy style: ripened for 50 to 150 days.', GORG_MAKE],
      ['Piccante', 'The sharper, firmer style: ripened for 80 to 270 days.', GORG_MAKE],
    ],
    keep: [['It keeps maturing after you buy it, so eat it within a few days. Keep it in the fridge, in its packaging.', GORG_MAKE]],
    tips: ['Dolce for a crowd, piccante for the blue-cheese fans.', 'Give it a spoon, not a knife, if it’s a ripe dolce.'],
  },
  {
    id: 'comte', slug: 'comte', name: 'Comté', tint: 'blush', home: 'World',
    kicker: 'Raw cow’s milk · Massif du Jura, France',
    intro: 'A mountain cheese that tastes different wheel to wheel, season to season. Nutty, fruity, long.',
    facts: [
      ['Where', 'The Massif du Jura: the Doubs and Jura departments and part of the Ain.', COMTE],
      ['Milk', 'Raw milk, only from Montbéliarde and French Simmental cows. Each cow has at least a hectare of pasture.', COMTE],
      ['Age', 'At least four months in the ripening cellar. Many wheels get much longer.', COMTE],
      ['Size', 'About 400 litres of milk go into one 40 kg wheel.', COMTE],
    ],
    keep: [],
    tips: ['Ask your cheesemonger how old it is: young Comté is milky and gentle, older ones get savoury and crystalline.', 'Take it out of the fridge an hour before you serve it.'],
  },
  {
    id: 'manchego', slug: 'manchego', name: 'Manchego', tint: 'blush', home: 'World',
    kicker: 'Sheep’s milk · La Mancha, Spain',
    intro: 'Spain’s best-known cheese, with the plaited pattern on its rind that makes it easy to spot.',
    facts: [
      ['Where', 'The provinces of Albacete, Ciudad Real, Cuenca and Toledo, which make up La Mancha.', MANCHEGO],
      ['Milk', 'Only from Manchega sheep registered in the area. A raw-milk Manchego may say “Artesano” on the label.', MANCHEGO],
      ['Age', 'At least 30 days for cheeses up to 1.5 kg; 60 days up to two years for larger ones.', MANCHEGO],
      ['The rind', 'Marked with the “pleita” plait pattern on the sides and the “flor” flower on the top and bottom.', MANCHEGO],
    ],
    keep: [],
    tips: ['Cut it in thin triangles, rind on, so everyone gets a bit of the edge.', 'Older Manchego can take a bolder red.'],
  },
  {
    id: 'pecorino-toscano', slug: 'pecorino-toscano', name: 'Pecorino Toscano', tint: 'sage', home: 'Italy',
    kicker: 'Sheep’s milk · Toscana, Italy',
    intro: 'Tuscany’s own sheep’s cheese: gentle when young, nutty and firm when it’s had time.',
    facts: [
      ['Where', 'All of Toscana, plus the municipalities of Allerona and Castiglione del Lago in Umbria and a few in Lazio.', PT],
      ['Milk', 'Whole sheep’s milk from the area, raw or heat-treated.', PT],
      ['Two styles', 'Tenero (soft), matured at least 20 days, and stagionato (semi-hard), matured at least four months.', PT],
      ['The rind', 'Yellow, from pale to deep yellow.', PT],
    ],
    keep: [],
    tips: ['Tenero for a summer board, stagionato with a glass of red.', 'Pecora is Italian for sheep: that’s where the name comes from.'],
  },
  {
    id: 'taleggio', slug: 'taleggio', name: 'Taleggio', tint: 'sage', home: 'Italy',
    kicker: 'Washed-rind cow’s milk · Lombardia, Piemonte and Veneto, Italy',
    intro: 'Smells louder than it tastes. Underneath the pink rind it’s soft, milky and gentle.',
    facts: [
      ['Where', 'The provinces of Bergamo, Brescia, Como, Lecco, Cremona, Milano, Lodi, Monza e della Brianza and Pavia in Lombardia, Novara and Verbano-Cusio-Ossola in Piemonte, and Treviso in Veneto.', TAL],
      ['Milk', 'Whole cow’s milk, raw or pasteurised.', TAL],
      ['Age', 'At least 35 days.', TAL],
      ['Shape and rind', 'A square block of 1.5 to 2.5 kg. The thin, naturally pink rind is treated only with water and salt.', TAL],
    ],
    keep: [],
    tips: ['Wrap it in baking paper, not plastic, so the rind can breathe.', 'If the smell worries your guests, serve it last, with a crisp white.'],
  },
  {
    id: 'stilton', slug: 'stilton', name: 'Stilton', tint: 'lilac', home: 'World',
    kicker: 'Cow’s milk blue · Leicestershire, Derbyshire and Nottinghamshire, England',
    intro: 'England’s great blue: creamy, crumbly and made in only three counties.',
    facts: [
      ['Where', 'Only in Leicestershire, Derbyshire and Nottinghamshire.', STILTON],
      ['Milk', 'Pasteurised cow’s milk from herds in those three counties.', STILTON],
      ['How it’s made', 'Never pressed: it forms its own slightly wrinkled crust. The blue-green veins radiate from the centre once the cheese is pierced, at about six weeks.', STILTON],
      ['Age', 'Typically 6 to 12 weeks for Blue Stilton, 10 to 15 for Mature and more than 15 for Vintage. There’s a White Stilton too, with no blue.', STILTON],
    ],
    keep: [],
    tips: ['Cut it in wedges from the centre out, so everyone gets the creamy middle and a bit of crust.', 'At Christmas it loves a fortified wine.'],
  },
  {
    id: 'cheddar', slug: 'cheddar', name: 'Cheddar', tint: 'blush', home: 'Australia',
    kicker: 'Cow’s milk · Made all over Australia, and the world',
    intro: 'Australia’s favourite cheese, and far more interesting once it’s been allowed to age.',
    facts: [
      ['Australia’s favourite', 'Dairy Australia calls cheddar Australia’s favourite cheese.', DA_CHEDDAR],
      ['How it’s made', 'Traditionally, by stacking blocks of curd on top of each other to press the whey out.', DA_CHEDDAR],
      ['How old', 'Mild: 1 to 3 months. Semi-matured: 3 to 6 months. Matured or tasty: 6 to 12 months. Vintage: 12 to 24 months.', DA_CHEDDAR],
    ],
    keep: [],
    tips: ['For a board, go vintage: look for the crunchy crystals.', 'Mild cheddar is for the sandwich; save the aged one for the shiraz.'],
  },
];
