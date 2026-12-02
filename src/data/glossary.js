// Label decoder: what the words on a wine or cheese label legally mean, worldwide.
// Every entry is checked against a regulator, a consortium or the law itself. Checked 2 December 2026.
// Rules change: re-check each entry once a year.

const EU_SCHEMES = { label: 'European Commission: EU quality schemes explained', url: 'https://agriculture.ec.europa.eu/farming/geographical-indications-and-quality-schemes/geographical-indications-and-quality-schemes-explained_en' };
const EU_QUALITY = { label: 'European Commission: quality schemes (PDO, PGI, TSG)', url: 'https://agriculture.ec.europa.eu/food-farming-fisheries/food-safety-and-quality/certification/quality-labels/quality-schemes-explained_en' };
const EPRS = { label: 'European Parliamentary Research Service: EU food quality schemes', url: 'https://enjoy-its-from-europe.campaign.europa.eu/system/files/2025-02/pdo-pgi-factsheet-european-parliamentary-research-service.pdf' };
const EU_SUGAR = { label: 'Regulation (EU) 2019/33, Annex III: sugar content of sparkling wine (EUR-Lex)', url: 'https://eur-lex.europa.eu/eli/reg_del/2019/33/2025-01-18' };
const DGCCRF_CHAMP = { label: 'DGCCRF (French consumer authority): reading a Champagne label', url: 'https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/champagne-connaitre-le-langage-des-etiquettes' };
const IT_LAW = { label: 'Italian Law 164/1992 on wine denominations (FAO Faolex)', url: 'https://faolex.fao.org/docs/pdf/ita5557.pdf' };
const IT_DLGS = { label: 'Italian Legislative Decree 61/2010: DOP = DOCG and DOC (WIPO Lex)', url: 'https://www.wipo.int/wipolex/en/text/234776' };
const RIOJA = { label: 'DOCa Rioja: classification (official)', url: 'https://riojawine.com/en/the-designation/classification/' };
const IVDP_SPECIAL = { label: 'IVDP (Port and Douro Wine Institute): special categories', url: 'https://ivdp.pt/en/wines/port-wines/special-categories/' };
const IVDP_INTRO = { label: 'IVDP: Port wine styles', url: 'https://ivdp.pt/en/wines/port-wines/introduction/' };
const WA_BLEND = { label: 'Wine Australia: the blending rules', url: 'https://wineaustralia.com/labelling/further-information/the-blending-rules' };
const WA_GI = { label: 'Wine Australia: making multiple GI claims', url: 'https://wineaustralia.com/news/articles/making-multiple-gi-claims' };
const TTB_AOO = { label: 'TTB (US regulator): appellations of origin', url: 'https://www.ttb.gov/appellations-of-origin' };
const CFR_427 = { label: '27 CFR 4.27: vintage wine (Cornell LII)', url: 'https://www.law.cornell.edu/cfr/text/27/4.27' };
const PR_FAQ = { label: 'Parmigiano Reggiano Consortium: FAQ', url: 'https://www.parmigianoreggiano.com/faq' };

// region: Everywhere in the EU | Italy | France | Spain | Portugal | Australia | United States
// kind: wine | cheese | both
export const glossary = [
  // EU-wide
  { term: 'PDO (DOP, AOP)', also: ['Protected Designation of Origin', 'DOP', 'AOP', 'Denominazione d’Origine Protetta', 'Appellation d’Origine Protégée'], region: 'European Union', kind: 'both',
    means: 'The EU’s strongest link between a name and a place. For a PDO wine, the grapes must come only from the named area; for a PDO cheese, it must be made in the area to the product’s rules. Parmigiano Reggiano, Roquefort and Manchego are PDOs.',
    sources: [EU_SCHEMES, EPRS] },
  { term: 'PGI (IGP, IGT)', also: ['Protected Geographical Indication', 'IGP', 'IGT', 'Indicazione Geografica Protetta'], region: 'European Union', kind: 'both',
    means: 'A looser link to place than PDO: at least one stage of production happens in the area, or for wine, a share of the grapes comes from it. Rules are set product by product.',
    sources: [EU_SCHEMES, EPRS] },
  { term: 'TSG', also: ['Traditional Speciality Guaranteed', 'STG'], region: 'European Union', kind: 'cheese',
    means: 'Protects a traditional recipe or method, not a place: it can be made anywhere that follows the rules. It doesn’t apply to wine or spirits.',
    sources: [EU_QUALITY, EPRS] },

  // Sparkling-wine sweetness (EU law, so it applies to Champagne, Prosecco, Cava, Franciacorta and more)
  { term: 'Brut nature', also: ['zero dosage', 'pas dosé', 'dosage zéro', 'non dosato'], region: 'European Union', kind: 'wine',
    means: 'The driest sparkling wine: less than 3 grams of sugar per litre, with no sugar added after the second fermentation.',
    sources: [EU_SUGAR, DGCCRF_CHAMP] },
  { term: 'Extra brut', region: 'European Union', kind: 'wine', means: 'A very dry sparkling wine: between 0 and 6 grams of sugar per litre.', sources: [EU_SUGAR, DGCCRF_CHAMP] },
  { term: 'Brut', region: 'European Union', kind: 'wine', means: 'The most common style of sparkling wine: less than 12 grams of sugar per litre.', sources: [EU_SUGAR, DGCCRF_CHAMP] },
  { term: 'Extra dry (extra sec)', also: ['extra sec', 'extra dry', 'extra secco'], region: 'European Union', kind: 'wine',
    means: 'Confusingly, sweeter than brut: between 12 and 17 grams of sugar per litre.', sources: [EU_SUGAR, DGCCRF_CHAMP] },
  { term: 'Dry (sec, secco)', also: ['sec', 'secco', 'dry'], region: 'European Union', kind: 'wine',
    means: 'On a sparkling wine, “dry” means between 17 and 32 grams of sugar per litre, so it tastes noticeably sweet.', sources: [EU_SUGAR, DGCCRF_CHAMP] },
  { term: 'Demi-sec (medium dry)', also: ['demi-sec', 'abboccato', 'medium dry', 'semi-seco'], region: 'European Union', kind: 'wine',
    means: 'A sweet sparkling wine: between 32 and 50 grams of sugar per litre. Good with fruit desserts and blue cheese.', sources: [EU_SUGAR] },
  { term: 'Doux (dolce, sweet)', also: ['doux', 'dolce', 'sweet', 'dulce'], region: 'European Union', kind: 'wine',
    means: 'The sweetest sparkling wine: more than 50 grams of sugar per litre.', sources: [EU_SUGAR] },

  // Italy
  { term: 'DOCG', also: ['Denominazione di Origine Controllata e Garantita'], region: 'Italy', kind: 'wine',
    means: 'Italy’s top wine designation, above DOC. Both DOCG and DOC are PDOs under EU law. Barolo, Brunello di Montalcino and Conegliano Valdobbiadene Prosecco Superiore are DOCGs.',
    sources: [IT_LAW, IT_DLGS] },
  { term: 'DOC', also: ['Denominazione di Origine Controllata'], region: 'Italy', kind: 'wine',
    means: 'A protected wine designation with its own rules on area, grapes and method. With DOCG, it makes up Italy’s PDO wines.', sources: [IT_LAW, IT_DLGS] },
  { term: 'IGT (IGP)', also: ['Indicazione Geografica Tipica', 'IGP'], region: 'Italy', kind: 'wine',
    means: 'Italy’s PGI level for wine: a named region with looser rules than DOC, which is why some famous Toscana reds use it.', sources: [IT_LAW, EU_SCHEMES] },
  { term: 'Parmigiano Reggiano: months on the label', also: ['stagionatura', '24 mesi', '36 mesi'], region: 'Italy', kind: 'cheese',
    means: 'Every Parmigiano Reggiano is matured for at least 12 months; the number on a wedge tells you how long yours had.', sources: [PR_FAQ] },

  // France
  { term: 'AOC (AOP)', also: ['Appellation d’Origine Contrôlée', 'AOP'], region: 'France', kind: 'both',
    means: 'France’s protected designation of origin, used for wines and cheeses such as Champagne, Comté and Roquefort. Under EU law it is a PDO.', sources: [EU_SCHEMES] },
  { term: 'Blanc de blancs', region: 'France', kind: 'wine', means: 'A white wine made only from white grapes. In Champagne, usually Chardonnay.', sources: [DGCCRF_CHAMP] },
  { term: 'Blanc de noirs', region: 'France', kind: 'wine', means: 'A white wine made from black grapes, pressed gently so the juice stays pale. In Champagne, Pinot Noir and Meunier.', sources: [DGCCRF_CHAMP] },

  // Spain (DOCa Rioja rules; other Spanish regions set their own minimums)
  { term: 'Crianza (Rioja)', region: 'Spain', kind: 'wine', means: 'In Rioja, a red aged at least 2 years, with at least 1 year in oak barrels. Whites and rosés need at least 6 months in oak.', sources: [RIOJA] },
  { term: 'Reserva (Rioja)', region: 'Spain', kind: 'wine', means: 'In Rioja, a red aged at least 3 years, with at least 1 year in oak and 6 months in bottle. Whites and rosés: at least 2 years, 6 months of it in oak.', sources: [RIOJA] },
  { term: 'Gran Reserva (Rioja)', region: 'Spain', kind: 'wine', means: 'In Rioja, a red aged at least 5 years, with at least 2 years in oak and 2 in bottle. Whites and rosés: at least 4 years, 6 months of it in oak.', sources: [RIOJA] },

  // Portugal
  { term: 'Vintage Port', region: 'Portugal', kind: 'wine', means: 'Port from a single year, bottled two to three years after the harvest, then left to develop in bottle for decades.', sources: [IVDP_SPECIAL] },
  { term: 'Late Bottled Vintage (LBV)', also: ['LBV'], region: 'Portugal', kind: 'wine', means: 'Port from a single year, bottled after four to six years in wood, so it’s ready to drink sooner than Vintage Port.', sources: [IVDP_SPECIAL] },
  { term: 'Tawny with an age (10, 20, 30, 40 years)', also: ['10 year old tawny', '20 year old tawny', '40 years'], region: 'Portugal', kind: 'wine',
    means: 'A blend aged in wood that has the character of a Port of the age on the label. The number describes the style rather than an exact age.', sources: [IVDP_SPECIAL, IVDP_INTRO] },
  { term: 'Colheita', region: 'Portugal', kind: 'wine', means: 'A tawny Port from a single harvest, aged in cask for at least seven years.', sources: [IVDP_SPECIAL] },

  // Australia
  { term: 'GI (Geographical Indication)', also: ['Barossa Valley', 'Margaret River', 'region on the label'], region: 'Australia', kind: 'wine',
    means: 'A registered Australian wine region. If one GI is on the label, at least 85% of the wine must come from it.', sources: [WA_GI, WA_BLEND] },
  { term: 'Variety and vintage (Australia)', also: ['shiraz 2024', 'single variety'], region: 'Australia', kind: 'wine',
    means: 'If an Australian label names one grape variety or one vintage, at least 85% of the wine must be that variety or from that year.', sources: [WA_BLEND] },

  // United States
  { term: 'AVA (American Viticultural Area)', also: ['Napa Valley', 'Willamette Valley', 'AVA'], region: 'United States', kind: 'wine',
    means: 'A government-approved US wine region. If an AVA is named on the label, at least 85% of the wine must come from grapes grown there.', sources: [TTB_AOO] },
  { term: 'Vintage (United States)', region: 'United States', kind: 'wine',
    means: 'With an AVA on the label, at least 95% of the wine must come from the stated year; with a state or county, at least 85%.', sources: [CFR_427] },
];

export const glossaryRegions = ['European Union', 'Italy', 'France', 'Spain', 'Portugal', 'Australia', 'United States'];
