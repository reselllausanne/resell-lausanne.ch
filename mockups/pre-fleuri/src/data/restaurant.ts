// Chaque donnée est tracée dans SOURCES.md (identifiants S1, S2, ...).
const nb = "\u00A0";

export const restaurant = {
  name: "Pré-Fleuri",
  cuisine: "Restaurant géorgien", // S1
  address: {
    street: "Avenue d’Ouchy 22", // S1
    zip: "1006",
    city: "Lausanne",
  },
  phone: { display: `021${nb}616${nb}63${nb}67`, tel: "+41216166367", plain: "021 616 63 67" }, // S1
  geo: { lat: 46.512848, lng: 6.6299357 }, // S1
  rating: { value: 4.6, count: 725, retrieved: "28 novembre 2026" }, // S1
  ratingDistribution: [
    { stars: 5, count: 576 },
    { stars: 4, count: 81 },
    { stars: 3, count: 26 },
    { stars: 2, count: 17 },
    { stars: 1, count: 25 },
  ], // S1
  // Horaires Google Maps (S1). Désaccords avec d’autres annuaires : voir SOURCES.md.
  hours: [
    { day: "Lundi", dow: 1, slots: [] as string[] },
    { day: "Mardi", dow: 2, slots: [`11${nb}h${nb}30 – 14${nb}h`, `18${nb}h${nb}30 – 23${nb}h`] },
    { day: "Mercredi", dow: 3, slots: [`11${nb}h${nb}30 – 14${nb}h`, `18${nb}h${nb}30 – 23${nb}h`] },
    { day: "Jeudi", dow: 4, slots: [`11${nb}h${nb}30 – 14${nb}h`, `18${nb}h${nb}30 – 23${nb}h`] },
    { day: "Vendredi", dow: 5, slots: [`11${nb}h${nb}30 – 14${nb}h`, `18${nb}h${nb}30 – 23${nb}h`] },
    { day: "Samedi", dow: 6, slots: [`12${nb}h${nb}30 – 15${nb}h`, `18${nb}h${nb}30 – minuit`] },
    { day: "Dimanche", dow: 0, slots: [`12${nb}h${nb}30 – 15${nb}h`, `18${nb}h${nb}30 – 23${nb}h`] },
  ],
  // S6 (Restaurant Guru), S1 (accessibilité)
  services: [
    "Réservation par téléphone",
    "Terrasse extérieure",
    "À emporter",
    "Cartes de crédit acceptées",
    "Wi-Fi",
    "Parking",
    "Entrée accessible en fauteuil roulant",
  ],
  metro: `Selon OpenStreetMap, l’arrêt de métro Délices (M2) est à environ 150${nb}m ; Note Gourmande cite aussi le métro Grancy, à moins de 5${nb}minutes à pied`, // S9, S13
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=46.512848,6.6299357",
  osmUrl: "https://www.openstreetmap.org/?mlat=46.512848&mlon=6.6299357#map=18/46.512848/6.6299357",
  facebookUrl: "https://facebook.com/194817821153110", // S10
  instagramHandle: "@restaurantgeorgien", // S10
  instagramUrl: "https://www.instagram.com/restaurantgeorgien/",
};

export const press = {
  gaultMillau: {
    title: "Au restaurant Pré-Fleuri, à Lausanne, comme en Géorgie",
    outlet: "GaultMillau",
    date: "5 décembre 2019",
    url: "https://www.gaultmillau.ch/fr/romandie-gourmande/au-restaurant-pre-fleuri-a-lausanne-comme-en-georgie-278036",
  }, // S3
  globalDining: {
    title: "Where to eat GEORGIA Lausanne: Pré-Fleuri",
    outlet: "Global Dining",
    date: "26 novembre 2024",
    url: "https://www.globaldining.ch/where-to-eat-georgia-lausanne-pre-fleuri/",
  }, // S4
};

// Étapes du scrollytelling. Textes reformulés à partir de la presse (S3, S4), jamais recopiés.
export const voyage = [
  {
    key: "khachapuri",
    name: "Khachapuri",
    text: "Des pains chauds recouverts de fromage, que l’on peut aussi garnir d’un jaune d’œuf à mélanger au fromage.",
    source: "GaultMillau (article de 2019)",
    price: `Iméréti 21${nb}CHF · Adjaruli 23${nb}CHF · Mégrouli 25${nb}CHF`,
    alt: `Khachapuri adjaruli${nb}: pain en forme de barque garni de fromage, d’un œuf et de beurre (illustration, pas le plat du restaurant)`,
  },
  {
    key: "khinkali",
    name: "Khinkali",
    text: `Raviolis géorgiens de fête, gros et farcis de bœuf${nb}: le jus qu’ils contiennent se boit à la première bouchée, avant d’attaquer la pâte et la farce.`,
    source: "GaultMillau (article de 2019)",
    price: `Khinkali 25${nb}CHF · aux champignons 27${nb}CHF`,
    alt: "Quatre khinkali, raviolis géorgiens, sur une assiette sombre (illustration)",
  },
  {
    key: "satsivi",
    name: "Satsivi",
    text: "Du poulet nappé d’une sauce aux noix et aux épices, que GaultMillau juge excellent.",
    source: "GaultMillau (article de 2019)",
    price: `23${nb}CHF`,
    alt: "Morceaux de poulet dans une sauce crémeuse aux noix, herbes ciselées et morceau de pain (illustration)",
  },
  {
    key: "pkhali",
    name: "Pkhali",
    text: `Une entrée à base de noix${nb}: aubergines fourrées et épinards hachés, présentés en petites portions sur une planche en bois.`,
    source: "Global Dining (article de 2024)",
    price: `21${nb}CHF`,
    alt: "Pkhali d’épinards en dôme sur une assiette blanche à motifs (illustration)",
    captionNote: `photo${nb}: variante aux épinards`,
  },
] as const;
