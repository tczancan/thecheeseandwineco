// Cheese guides. Every line under `facts` and `keep` repeats its source; `tips` are our own opinion and say so on the page.
// Checked 11 December 2026. Re-check once a year.
const PR_FAQ = { label: 'Consorzio del Formaggio Parmigiano Reggiano: FAQ', url: 'https://www.parmigianoreggiano.com/faq' };
const GORG_AREA = { label: 'Consorzio per la Tutela del Formaggio Gorgonzola: production area', url: 'https://en.gorgonzola.com/production-area/' };
const GORG_MAKE = { label: 'Consorzio Gorgonzola: secrets of production and storage', url: 'https://en.gorgonzola.com/news/gorgonzola-pdo-secrets-of-production-and-storage/' };
const COMTE = { label: 'Comté interprofession (CIGC): press kit', url: 'https://comte.com/documents/dossier-de-presse-comte-2015' };
const MANCHEGO = { label: 'Queso Manchego PDO specification (UK Government copy)', url: 'https://assets.publishing.service.gov.uk/media/6682d6645b0d63b556a4b56f/Queso_Manchego_DOP_20.pdf' };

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
];
