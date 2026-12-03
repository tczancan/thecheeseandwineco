// Unsplash shortlist for Tiago to approve (3 Dec 2026). Not used on public pages until approved.
// Found by searching unsplash.com; free (not Unsplash+) results whose descriptions show no people.
// Photographer names come from the search pages and are re-checked on each photo's own page before use.
const u = (id) => `https://images.unsplash.com/photo-${id}`;
export const slots = [
  { key: 'soft', label: 'Soft, white-rind cheese (Brie, Camembert)', use: 'Pairings and tools with Brie or soft cheese', items: [
    [1, '1794123879890-9de633f73b82', 'Brie with strawberries, basil and honey', 'Illia Bondar', 'viktoriiailliaphotography', 'brie-cheese-with-strawberries-and-honey-lH5l9UbvhXY'],
    [2, '1764025268373-7c7a00ec516c', 'Assortment of cheeses including blue cheese and brie', 'Duskfall Crew', 'duskfallcrew', 'assortment-of-cheeses-including-blue-cheese-and-brie-wSVRe9kqRgU'] ] },
  { key: 'fresh', label: 'Fresh and goat’s cheese', use: 'Goat’s cheese pairings', items: [
    [3, '1624806992066-5ffcf7ca186b', 'White round cheeses on a steel tray', 'Zoe Richardson', 'farmsteadphoto', 'white-round-food-on-stainless-steel-tray-YFmkU2EOm-8'],
    [4, '1624806992221-12d8062c35e5', 'White round cheeses on a grey tray', 'Zoe Richardson', 'farmsteadphoto', 'white-round-food-on-gray-tray-aglNvkFg06k'] ] },
  { key: 'firm', label: 'Firm and hard cheese (Parmigiano Reggiano, cheddar, Comté, Gruyère, pecorino, Manchego)', use: 'Most pairings; Places header for cheese', items: [
    [5, '1654184724622-53c517f57dc4', 'Two cheese wheels on a wooden surface', 'Elio Santos', 'eliomendes', 'a-close-up-of-two-cheese-wheels-on-a-wooden-surface-5t74Jkb00_8'],
    [6, '1729671971046-428d29acfa1f', 'Cheese wheels stacked', 'Finn Passchier', 'finnpass', 'a-bunch-of-cheese-stacked-on-top-of-each-other-z6o5ytLwPc4'],
    [7, '1707226585034-14e6d746ed95', 'Several stacks of cheese wheels', 'David Xeli', 'dxelihside', 'several-stacks-of-cheese-stacked-on-top-of-each-other-CxjyaNjSdzY'],
    [8, '1646369735716-b425db671b5b', 'A stack of cheese wheels', 'Kelly Visel', 'kellyvisel', 'a-stack-of-cheese-stacked-on-top-of-each-other-DyHwVJ5hnoQ'],
    [9, '1726335583910-909e1744b13d', 'A large stack of cheese wheels', 'Kseniia Zapiatkina', 'zapiatkina', 'a-large-amount-of-cheese-stacked-on-top-of-each-other-WQGz8BcDddw'],
    [10, '1764207594001-32e4519ebf5d', 'Round cheeses on wooden shelves', 'Malcolm Broström', 'malcolmovo', 'round-cheeses-arranged-on-wooden-shelves-5YjRIGv2WeE'],
    [11, '1566935404705-c22355bfa3ac', 'Round cheeses on a rack', 'Xavier von Erlach', 'xavier_von_erlach', 'round-cheeses-on-rack-AU2goNvfyWU'],
    [12, '1655662844300-e59c3d2e7587', 'A block of cheese', 'Samuele Pieretti', 'samuelepieretti', 'a-block-of-cheese-738SccVrnD8'] ] },
  { key: 'board', label: 'Cheese boards', use: 'Board Builder, pair-along, newsletter, home page', items: [
    [13, '1767500536243-bf6807a331e4', 'Board with fruit, cheeses and bread', 'Paul Torres', 'paularturotorres', 'gourmet-charcuterie-board-with-fruits-cheeses-and-bread-Docho8lOC5I'],
    [14, '1707079288822-be30b3d1de72', 'Wooden board with many cheeses', 'Maryam Sicard', 'maryam_sicard', 'a-wooden-cutting-board-topped-with-lots-of-different-types-of-cheese-hD6OvoKMYgM'],
    [15, '1627935722051-395636b0d8a5', 'Sliced cheese on a wooden board', 'Andra C Taylor Jr', 'taylormadeglobal', 'sliced-cheese-on-brown-wooden-chopping-board-_L5MGd0w1FQ'],
    [16, '1775210241095-b9f103b14f05', 'Cheeses at a market', 'T', 'tanyabarrow', 'variety-of-cheeses-displayed-in-a-market-ENqKx5IIjik'],
    [17, '1691472898747-363d6d7409de', 'Cheeses on a wooden table', 'Bret Lama', 'sepiatone', 'a-bunch-of-cheese-sitting-on-top-of-a-wooden-table-7iDe-nmGoos'],
    [18, '1773754109448-13d2af138059', 'Board with meats, cheeses, fruit and crackers', 'phoebe lynch', 'siorraidh', 'gourmet-charcuterie-board-with-meats-cheeses-fruits-and-crackers-yypStCHlxAA'] ] },
  { key: 'sparkling', label: 'Sparkling', use: 'Sparkling pairings, pair-along, Christmas', items: [
    [19, '1669067166035-7e37abaecec8', 'Two glasses of sparkling wine on a table', 'Karol Chomka', 'karolchomka', 'two-glasses-of-champagne-on-a-table-YY-phoTAZjw'],
    [20, '1574494349420-ecf8ccbff974', 'Two sparkling wine glasses', 'Ilyuza Mingazova', 'ilyuza', 'two-champagne-glasses-Lxbx4OL8t9w'] ] },
  { key: 'white', label: 'White wine', use: 'Crisp and rich white pairings', items: [
    [21, '1585553616435-2dc0a54e271d', 'Glass of white wine', 'Corina Rainer', 'corina_rainer_', 'clear-wine-glass-with-yellow-liquid-sScNrKruEPs'],
    [22, '1596438214057-5ff7c7fa76b1', 'Glass of white wine', 'Big Dodzy', 'bigdodzy', 'clear-wine-glass-with-yellow-liquid-saw2ahar17s'] ] },
  { key: 'rose', label: 'Rosé (no clear match found: check colour)', use: 'Rosé pairings', items: [
    [23, '1610218588433-227ebd3e8fea', 'Wine glasses (described as red liquid)', 'Mathilde Langevin', 'mathildelangevin', 'clear-wine-glasses-with-red-liquid-IZB7W07TvxQ'],
    [24, '1569153482031-a3cebdedf294', 'Glass of wine', 'Mona Miller', 'm0ther_0f_memes', 'clear-wine-glass-with-wine-EfUwk0C3RE8'] ] },
  { key: 'red', label: 'Red wine', use: 'Red pairings', items: [
    [25, '1610458034932-dc165f29499e', 'Glass of red wine', 'Thomas Franke', 'thomas094', 'clear-wine-glass-with-red-wine-LQ5o5boYE-8'],
    [26, '1630369160812-26c7604cbd8c', 'Red wine in a glass', 'Saman Taheri', 'libraryofsamael', 'red-wine-in-clear-wine-glass-MXMs8q2OjeA'],
    [27, '1474722883778-792e7990302f', 'Red wine with grapes and a leaf', 'Roberta Sorge', 'robertina', 'red-wine-glass-with-grapes-IywM7AQTZcM'],
    [28, '1771764712380-265807360a17', 'Red wine being poured (check for a hand)', 'Ahmadreza Rezaie', 'ahmdrzarzai', 'red-wine-being-poured-into-a-glass-eKcDeJQRn7c'] ] },
  { key: 'sweet', label: 'Sweet and fortified (glasses and cellars)', use: 'Port, Sauternes, Rutherglen, Passito pairings; Seppeltsfield and Graham’s if no true match', items: [
    [29, '1758384077164-c00b53cf718f', 'Glass of amber liquid next to a menu (check the menu text)', 'Bundo Kim', 'bundo', 'a-glass-of-amber-liquid-next-to-a-dinner-menu-CRXV0X63-Ds'],
    [30, '1566467021572-37fbefe8fcb2', 'Pile of barrels', 'Svetlana Gumerova', 'bananablackcat', 'pile-of-barrels-nZVjwM1xWU0'],
    [31, '1767510533188-719c5f9ab4dd', 'Barrels in a dark cellar', 'Madeline Liu', 'madeline_sd', 'wooden-barrels-stacked-in-a-dark-cellar-yOsB-e2iuZg'],
    [32, '1774900131812-e1676edbeca0', 'Barrels in a dim cellar', 'Gonzalo Facello', 'gonchifacello', 'wooden-barrels-stacked-in-a-dimly-lit-cellar-Xwoo6GbpTVg'],
    [33, '1572913017567-02f0649bc4fd', 'Wine barrels', 'Jim Harris', 'jamesharris_photography', 'wine-barrel-lot-zDlusnb3G3Q'],
    [34, '1643087448435-72f70bd4ce88', 'A row of barrels in a cellar', 'David Goldman', 'davidjessephoto', 'a-row-of-wine-barrels-in-a-wine-cellar-27G8PF-fjrs'] ] },
  { key: 'vineyard', label: 'Vineyards (no place named)', use: 'Generic wine headers only, never captioned as a named place', items: [
    [35, '1749217327112-b208e652e82e', 'Vineyards and houses in rolling hills', 'David Salamanca', 'daveslmnca', 'vineyards-and-houses-dot-a-green-rolling-landscape-jjxyXtmYBvI'],
    [36, '1472352327492-9765783b74e1', 'White grapes in a vineyard at golden hour', 'Thomas Schaefer', 'tomonine', 'white-grapes-in-vineyard-at-harvest-ApoYbda6_3Y'],
    [37, '1602170284428-ee97ca15e4ce', 'Grapes hanging from a vine', 'Andrea Cairone', 'kaicaironejpg', 'a-bunch-of-grapes-hanging-from-a-vine-mln9Pq0WRVA'] ] },
].map((s) => ({ ...s, items: s.items.map(([n, id, alt, name, user, page]) => ({ n, src: u(id), alt, name, user, page: `https://unsplash.com/photos/${page}` })) }));
