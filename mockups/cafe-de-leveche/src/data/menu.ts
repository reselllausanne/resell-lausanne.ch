export type Dish = {
  name: string
  desc?: string
  price: string
  tags?: ('vegan' | 'saison' | 'hiver' | 'verifier')[]
  note?: string
}

export type Group = { title: string; subtitle?: string; items: Dish[] }

export type Category = {
  id: string
  label: string
  intro?: string
  groups: Group[]
}

export const menu: Category[] = [
  {
    id: 'entrees',
    label: 'Entrées',
    intro: 'Entrées et plus…',
    groups: [
      {
        title: 'Entrées',
        items: [
          { name: 'Potage du jour', desc: 'Soupe, velouté, crème…', price: '9.50' },
          { name: 'Salade verte', price: '7.00' },
          { name: 'Salade mêlée', desc: 'Crudités et salade', price: '9.50' },
          { name: 'Poêlée de chanterelles en persillade', price: '14.50', tags: ['saison'], note: "Saison d'automne uniquement" },
          {
            name: 'Planchette valaisanne',
            desc: 'Viande séchée, jambon cru, fromage de la Gruyère, cornichons et petits oignons',
            price: '27.50'
          },
          { name: 'Planchette de viande séchée', desc: 'Cornichons et oignons grelots', price: '29.00' },
          { name: 'Assiette du Patron', desc: "Gambas sautées, parfumées à l'ail et au piment d'Espelette", price: '15.50' },
          {
            name: 'Croustillants au fromage de chèvre',
            desc: 'Graines de sésame, salade panachée (4 pièces)',
            price: '27.50'
          }
        ]
      }
    ]
  },
  {
    id: 'pates',
    label: 'Pâtes & risottos',
    intro: 'Pasta e basta !!',
    groups: [
      {
        title: 'Pasta e basta',
        items: [
          {
            name: 'Pappardelle Toscane',
            desc: 'Crème, chanterelles, émincé de veau, roquette fraîche',
            price: '27.50'
          },
          { name: 'Fusilli végétarien', desc: 'Légumes frais, pesto, tomates fraîches concassées', price: '24.50', tags: ['vegan'] },
          { name: 'Penne à la vodka', desc: 'Lardons grillés, sauce tomate, crème, fromage râpé, vodka', price: '26.50' },
          { name: 'Spaghetti Carbonara', desc: 'Lardons grillés, crème, grana padano râpé', price: '24.50' },
          {
            name: 'Penne sicilienne al carne',
            desc: 'Émincé de bœuf, tomates, olives, aubergine, légèrement pimentées',
            price: '27.50'
          }
        ]
      },
      {
        title: 'Risotto',
        items: [
          { name: 'Risotto crémeux aux chanterelles', desc: 'Sautées aux oignons, fini au grana padano', price: '27.50' },
          {
            name: 'Risotto crémeux au foie gras et magret',
            desc: 'Éclats de foie gras de canard et lamelles de magret de canard',
            price: '29.50'
          }
        ]
      }
    ]
  },
  {
    id: 'gourmets',
    label: 'Plats des gourmets',
    groups: [
      {
        title: 'Les plats des gourmets',
        items: [
          {
            name: "Tartare de bœuf l'Évêché",
            desc: 'Huile aromatisée à la truffe blanche, coupeaux de fromage, toasts et pommes frites (220 g)',
            price: '5.00',
            tags: ['verifier'],
            note: 'Prix tel que publié sur la carte PDF (« 5.00 »), probablement une coquille à confirmer avec le restaurant.'
          },
          {
            name: 'Roast-beef froid',
            desc: 'Sauce tartare et pommes frites (200 g)',
            price: '27.50'
          },
          {
            name: "Salade L'Évêché",
            desc: 'Aiguillettes de poulet snackées à la plancha, salade panachée, bâtonnets de fromage de la Gruyère',
            price: '26.50'
          },
          {
            name: 'Beignets de fromage (malakoff de Vinzel)',
            desc: 'Salade panachée et copeaux de charcuterie (3 pièces)',
            price: '29.50'
          },
          {
            name: 'Cordon bleu de poulet',
            desc: 'Spaghetti al dente, sauce tomate provençale parfumée au pesto (220 g)',
            price: '32.50'
          }
        ]
      }
    ]
  },
  {
    id: 'terroir',
    label: 'Terroir vaudois',
    intro: 'La touche vaudoise…',
    groups: [
      {
        title: 'Plats du terroir',
        items: [
          { name: 'Saucisse à rôtir', desc: 'Sauce aux échalotes, rösti maison, légumes de saison (220 g)', price: '27.50' },
          { name: 'Filets de perche « Belle Meunière »', desc: 'Sauce tartare, garniture au choix (200 g)', price: '34.50' },
          { name: 'Émincé de veau à la zurichoise', desc: 'Champignons de Paris, rösti maison, légumes de saison', price: '36.50' },
          { name: 'Papet vaudois', desc: 'Écrasée de poireaux et de pommes de terre, finie à la crème', price: '25.50' },
          { name: 'Croûte gratinée au fromage', desc: 'Avec ou sans jambon, garnie à l’œuf au plat', price: '25.50' }
        ]
      },
      {
        title: 'Rösti',
        items: [
          { name: 'Rösti Tomme', desc: 'Pommes de terre râpées dorées au beurre, tomme vaudoise panée et bacon grillé', price: '26.50' },
          { name: 'Rösti Maison', desc: 'Pommes de terre râpées dorées au beurre, œuf au plat et bacon grillé', price: '26.50' }
        ]
      },
      {
        title: 'Assiette escale',
        subtitle: 'Voyagez tout en restant à table !',
        items: [
          {
            name: 'Escalopes de poulet grillées',
            desc: 'Sauce au curry rouge, timbale de riz basmati, légumes de saison',
            price: '29.50'
          }
        ]
      }
    ]
  },
  {
    id: 'boucher',
    label: 'Assiettes du boucher',
    groups: [
      {
        title: 'Assiettes du boucher',
        subtitle: 'Garnitures au choix : pommes frites, légumes, riz ou rösti',
        items: [
          { name: 'Entrecôte parisienne de bœuf grillée', desc: 'Sauce café de Paris (220 g)', price: '37.50' },
          { name: 'Onglet de bœuf mariné et grillé', desc: 'Sauce au poivre concassé (220 g)', price: '34.50' },
          { name: 'Entrecôte de cheval grillée', desc: 'Sauce café de Paris (220 g)', price: '33.50' },
          { name: 'Médaillons de filet de bœuf grillés', desc: 'Sauce aux chanterelles (200 g)', price: '43.50' },
          { name: 'Magret de canard en médaillons', desc: 'Sauce aux morilles, rösti doré maison, légumes du jour', price: '38.50' },
          { name: 'Langue de bœuf', desc: 'Sauce crémeuse aux câpres, riz créole, légumes de saison', price: '26.50' },
          {
            name: 'Choucroute royale',
            desc: 'Variétés de viande de porc : saucisson vaudois, saucisses de Vienne, poitrine salée, jambonneau…',
            price: '32.50',
            tags: ['hiver'],
            note: 'Plat d’hiver, servi du 21 décembre au 20 mars'
          }
        ]
      }
    ]
  },
  {
    id: 'fondues',
    label: 'Fondues',
    intro: 'Spécialiste invétéré des fondues au fromage. Fromages d’alpage suisse.',
    groups: [
      {
        title: 'Fondues aux fromages suisses',
        subtitle: 'Prix par personne · servies au minimum pour 2 personnes',
        items: [
          { name: 'Fondue des amoureux', desc: 'À la salsa de truffes', price: '35.50' },
          { name: 'Fondue Flora', desc: 'Aux morilles et aux chanterelles', price: '36.50' },
          { name: 'Fondue moitié-moitié', desc: 'Gruyère et vacherin', price: '27.50' },
          { name: 'Fondue chevrière', desc: 'Gruyère et vacherin, relevée au fromage de chèvre', price: '29.50' },
          { name: 'Fondue Chapeau pur vacherin', desc: 'Servie tiède dans un pain surprise, pommes de terre raclette', price: '29.50' },
          { name: 'Fondue aux bolets', price: '29.00' },
          { name: 'Fondue Dino', desc: 'Échalotes et piment', price: '28.50' },
          { name: 'Fondue à la tomate', desc: 'Servie avec pommes de terre', price: '28.50' },
          { name: 'Fondue à la fleur de thym frais', price: '28.50' },
          { name: 'Fondue au poivre vert concassé', price: '28.50' },
          { name: 'Fondue aux échalotes', price: '28.50' },
          { name: 'Fondue au piment', price: '28.50' },
          { name: 'Fondue aux 4 fromages', desc: 'Appenzeller, vacherin, gruyère, tilsiter', price: '28.50' },
          { name: 'Fondue maison', desc: "À la bière, relevée à l'armagnac", price: '28.50' }
        ]
      },
      {
        title: 'En supplément',
        items: [
          { name: 'Portion de pommes de terre', price: '3.00' },
          { name: 'Portion de cornichons et petits oignons', price: '5.00' }
        ]
      }
    ]
  },
  {
    id: 'cafeteria',
    label: 'Café & douceurs',
    groups: [
      {
        title: 'Cafeteria',
        items: [
          { name: 'Café expresso', price: '3.80' },
          { name: 'Café ristretto', price: '3.80' },
          { name: 'Café au lait', price: '4.50' },
          { name: 'Café capuccino', price: '4.50' },
          { name: 'Café décaféiné', price: '4.00' },
          { name: 'Thé', price: '3.80' },
          { name: 'Ovomaltine', price: '4.50' },
          { name: 'Chocolat chaud Marta', desc: 'Recette maison', price: '5.50' },
          { name: 'Chocolat chaud Viennois', desc: 'Recette maison', price: '6.50' },
          { name: 'Croissant', price: '1.40' }
        ]
      }
    ]
  }
]

export type Wine = { name: string; prices: (string | null)[] }
export type WineGroup = { title: string; columns: string[]; wines: Wine[] }

const openCols = ['1 dl', '2 dl', '3 dl', '5 dl']
const bottle = ['75 cl']
const desiree = ['50 cl']

export const wines: WineGroup[] = [
  {
    title: 'Vins blancs ouverts',
    columns: openCols,
    wines: [
      { name: 'Mont-sur-Rolle AOC « Fines Roches »', prices: ['4.00', '8.00', '12.00', '20.00'] },
      { name: 'La Côte AOC Féchy « Château de Malessert »', prices: ['5.50', '11.00', '16.50', '27.50'] },
      { name: 'Chardonne AOC « Fines Roches »', prices: ['4.50', '9.00', '13.50', '22.50'] },
      { name: 'Fendant Monroussy', prices: ['4.50', '9.00', '13.50', '22.50'] },
      { name: 'Johannisberg « Fines Roches »', prices: ['5.90', '11.80', '17.70', '29.50'] },
      { name: 'Petite Arvine AOC Valais', prices: ['8.50', '17.00', '25.50', '42.50'] }
    ]
  },
  {
    title: 'Vins rosés ouverts',
    columns: openCols,
    wines: [
      { name: 'Gamay Romand « Bellarosa »', prices: ['4.00', '8.00', '12.00', '20.00'] },
      { name: 'Aigle des Murailles 2022 AOC', prices: ['7.50', '15.00', '22.50', '37.50'] }
    ]
  },
  {
    title: 'Vins rouges ouverts',
    columns: openCols,
    wines: [
      { name: 'Goron', prices: ['4.50', '9.00', '13.50', '22.50'] },
      { name: 'Vaud AOC « Gamaret / Garanoir »', prices: ['5.90', '11.80', '17.70', '29.50'] },
      { name: 'Côtes du Rhône', prices: ['4.00', '8.00', '12.00', '20.00'] },
      { name: "Montepulciano d'Abruzzo", prices: ['4.50', '9.00', '13.50', '22.50'] },
      { name: 'Galotta AOC', prices: ['7.90', '15.80', '23.70', '39.50'] }
    ]
  },
  {
    title: 'Les Désirées — blancs',
    columns: desiree,
    wines: [
      { name: 'Lavaux AOC, Epesses', prices: ['24.00'] },
      { name: 'Chablais AOC, Yvorne', prices: ['24.00'] },
      { name: 'Chablais AOC, Ollon', prices: ['24.00'] },
      { name: 'Villette AOC', prices: ['23.00'] },
      { name: 'Johannisberg Fines Roches', prices: ['37.50'] }
    ]
  },
  {
    title: 'Les Désirées — rosés',
    columns: desiree,
    wines: [
      { name: 'Rosé Gamay vaudois', prices: ['24.00'] },
      { name: 'Œil de perdrix vaudois', prices: ['24.00'] }
    ]
  },
  {
    title: 'Les Désirées — rouges',
    columns: desiree,
    wines: [
      { name: 'Vaud AOC Gamaret / Garanoir', prices: ['27.00'] },
      { name: 'Pinot noir romand', prices: ['24.00'] },
      { name: 'Pinot noir du Chablais', prices: ['24.00'] },
      { name: "Pinot noir d'Aigle", prices: ['24.00'] },
      { name: 'Humagne du Valais, Les Félines', prices: ['32.00'] },
      { name: 'Syrah du Valais, Les Félines', prices: ['32.00'] },
      { name: "Montepulciano d'Abruzzo (DOC, vin italien)", prices: ['24.00'] }
    ]
  },
  {
    title: 'Vins blancs en bouteille',
    columns: bottle,
    wines: [
      { name: '2021 La Braise d’enfer « Epesses »', prices: ['49.00'] },
      { name: '2022 Dézaley « Clos des Moines » Grand Cru, Ville de Lausanne', prices: ['59.50'] },
      { name: '2022 Lavaux AOC Grand Cru Calamin, Epesses', prices: ['46.00'] },
      { name: "2022 Chablais AOC Yvorne, L'Ovaille", prices: ['59.50'] },
      { name: '2022 Chablais AOC Yvorne, Clos de la George', prices: ['48.50'] },
      { name: '2022 Château de Vinzel Grand Cru', prices: ['45.00'] },
      { name: '2022 Domaine des Abesses, La Côte AOC', prices: ['44.00'] },
      { name: '2022 Lavaux AOC Villette Grandvaux', prices: ['42.00'] },
      { name: '2022 La Côte AOC Féchy « Château de Malessert »', prices: ['44.00'] },
      { name: '2022 La Côte de Morges Vieille Vigne, 1er prix mondial du Chasselas', prices: ['44.00'] },
      { name: '2022 Chablais AOC Aigle, Les Murailles', prices: ['49.50'] },
      { name: '2023 Saint-Saphorin, Domaine du Burignon, Ville de Lausanne', prices: ['53.00'] },
      { name: '2022 Dame de Sion « Fendant du Valais »', prices: ['44.00'] },
      { name: '2022 Johannisberg Siccus, Mont d’Or AOC', prices: ['49.00'] },
      { name: '2022 Petite Arvine AOC Valais', prices: ['58.00'] }
    ]
  },
  {
    title: 'Vins rosés en bouteille',
    columns: bottle,
    wines: [
      { name: "2021 Neuchâtel Œil de Perdrix, Château d'Auvernier", prices: ['45.00'] },
      { name: '2022 Aigle, Les Murailles AOC', prices: ['49.00'] }
    ]
  },
  {
    title: 'Vins rouges en bouteille',
    columns: bottle,
    wines: [
      { name: '2022 La Licorne Galotta AOC', prices: ['52.00'] },
      { name: '2019 Dézaley « Clos des Moines » Merlot-Gamay, Ville de Lausanne', prices: ['59.50'] },
      { name: '2020 Vaud AOC Exellis « Charles Rolaz »', prices: ['48.50'] },
      { name: '2022 Saint-Saphorin Pinot noir « Olivier Ducret » AOC Lavaux', prices: ['45.00'] },
      { name: '2022 Vaud AOC Gamaret Garanoir', prices: ['44.00'] },
      { name: '2022 Pinot noir vaudois « Vins des Croisés »', prices: ['44.00'] },
      { name: '2020 Chablais AOC Clos de Châtelard, Villeneuve', prices: ['46.00'] },
      { name: '2020 Dôle des Monts', prices: ['45.00'] },
      { name: '2022 Humagne du Valais « Les Félines »', prices: ['48.50'] },
      { name: '2022 Syrah du Valais « Les Félines »', prices: ['54.50'] },
      { name: '2020 Merlot Réserve', prices: ['62.00'] }
    ]
  },
  {
    title: "Côtes-du-Rhône, Bordeaux & Sud de la France",
    columns: bottle,
    wines: [
      { name: '2021 Plan de Dieu, Domaine Rose Dieu', prices: ['47.00'] },
      { name: '2022 Crozes-Hermitage, Les Hauts Granites', prices: ['53.00'] },
      { name: '2020 Gigondas, Domaine de la Bastide, Saint-Vincent', prices: ['68.00'] },
      { name: '2020 Châteauneuf-du-Pape, La Bastide Saint Dominique', prices: ['79.00'] },
      { name: '2022 Domaine La Garrigue, Vacqueyras', prices: ['47.50'] },
      { name: '2018 Saint-Émilion, Château La Grangère', prices: ['68.00'] },
      { name: '2019 Corbières, Château Bel-Evêque', prices: ['49.00'] },
      { name: '2020 Corbières, Château Bel-Evêque, Cuvée Cardinal', prices: ['69.00'] }
    ]
  },
  {
    title: 'Vin italien',
    columns: bottle,
    wines: [{ name: '2019 Guidalberto', prices: ['90.00'] }]
  }
]

export const weeklyMenu = {
  title: 'Menus de la semaine',
  period: 'Du lundi 23 au vendredi 27 novembre 2026',
  note: 'Menus du jour servis uniquement à midi. Exemple de la semaine publiée sur leveche.ch ; ils changent chaque semaine.',
  price: '20.00',
  days: [
    { day: 'Lundi', dish: 'Rôti de chevreuil, sauce poivre concassé, linguine au beurre, légumes croquants, salade ou potage du jour' },
    { day: 'Mardi', dish: 'Émincé de poulet au curry doux, riz basmati sauté aux légumes croquants, ou potage du jour ou salade verte' },
    { day: 'Mercredi', dish: 'Papardelle à la sauce safranée garnie aux crevettes et aux lamelles de légumes, salade verte ou potage du jour' },
    { day: 'Jeudi', dish: 'Roast-beef de bœuf à l’anglaise, sauce au poivre vert, légumes de saison, ou potage du jour ou salade' },
    { day: 'Vendredi', dish: 'Filets de perche poêlés, sauce tartare, pommes frites, légumes, potage ou salade verte' }
  ],
  suggestions: [
    { name: 'Entrecôte de cheval grillée, sauce café de Paris', price: '25.50' },
    { name: 'Souris de chevreuil sauce grand veneur, linguine, légumes de saison', price: '34.50' },
    { name: 'Paupiettes de bœuf à la milanaise, croquettes de polenta et légumes de saison', price: '25.50' }
  ]
}

export const groupMenus = {
  title: 'Menus de groupe',
  intro: 'Au-delà de 12 personnes. Menus végans possibles. Le choix ne peut dépasser 2 menus par groupe, sauf exception.',
  menus: [
    {
      name: 'Menu Caquelon',
      price: '41.50',
      courses: ['Assiette valaisanne', 'Fondue moitié-moitié, pommes de terre raclette', 'Meringue à la double crème de Gruyère et coulis de fruits rouges']
    },
    {
      name: 'Menu Pêcheur',
      price: '41.50',
      courses: ['Salade de saison et son mélange de crudités', 'Filets de perche poêlés à la meunière, sauce tartare, pommes frites, légumes primeurs', 'Salade de fruits frais']
    },
    {
      name: 'Menu Vaudois',
      price: '42.50',
      courses: ['Croustillants de fromage de chèvre sur tranche de pomme acidulée', 'Papet vaudois et son écrasée de poireau et de pommes de terre', 'Flan caramel aux baies rouges']
    },
    {
      name: 'Menu Business',
      price: '65.50',
      courses: ['Mini tartare de saumon parfumé à l’aneth', 'Médaillons de filet de bœuf, sauce à la truffe noire, légumes croquants, rösti doré maison', 'Coulant au chocolat et son coulis de fruits rouges']
    },
    {
      name: 'Menu Why not',
      price: '62.50',
      courses: ['Poêlée de gambas à la provençale', 'Magret de canard poêlé, sauce aux agrumes, légumes croquants, croquettes de polenta', 'Vacherin glacé et son coulis de fruits rouges']
    }
  ]
}
