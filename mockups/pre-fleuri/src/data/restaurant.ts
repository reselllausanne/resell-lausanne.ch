// Chaque donnée est tracée dans SOURCES.md (identifiants S1, S2, ...).
export const restaurant = {
  name: "Pré-Fleuri",
  cuisine: "Restaurant géorgien", // S1
  address: {
    street: "Avenue d'Ouchy 22", // S1
    zip: "1006",
    city: "Lausanne",
  },
  phone: { display: "021 616 63 67", tel: "+41216166367" }, // S1
  geo: { lat: 46.512848, lng: 6.6299357 }, // S1
  rating: { value: 4.6, count: 725, retrieved: "28 novembre 2026" }, // S1
  ratingDistribution: [
    { stars: 5, count: 576 },
    { stars: 4, count: 81 },
    { stars: 3, count: 26 },
    { stars: 2, count: 17 },
    { stars: 1, count: 25 },
  ], // S1
  // Horaires Google Maps (S1). Désaccord avec d'autres annuaires : voir SOURCES.md.
  hours: [
    { day: "Lundi", dow: 1, slots: [] as string[] },
    { day: "Mardi", dow: 2, slots: ["11:30–14:00", "18:30–23:00"] },
    { day: "Mercredi", dow: 3, slots: ["11:30–14:00", "18:30–23:00"] },
    { day: "Jeudi", dow: 4, slots: ["11:30–14:00", "18:30–23:00"] },
    { day: "Vendredi", dow: 5, slots: ["11:30–14:00", "18:30–23:00"] },
    { day: "Samedi", dow: 6, slots: ["12:30–15:00", "18:30–00:00"] },
    { day: "Dimanche", dow: 0, slots: ["12:30–15:00", "18:30–23:00"] },
  ],
  // S6 (Restaurant Guru), S1 (accessibilité), S9 (métro)
  services: [
    "Réservation par téléphone",
    "Terrasse extérieure",
    "À emporter",
    "Cartes de crédit acceptées",
    "Wifi",
    "Parking",
    "Entrée accessible en fauteuil roulant",
  ],
  metro: "À moins de 5 minutes à pied de la station de métro Grancy", // S9
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=46.512848,6.6299357",
  osmUrl: "https://www.openstreetmap.org/?mlat=46.512848&mlon=6.6299357#map=18/46.512848/6.6299357",
  facebookUrl: "https://facebook.com/194817821153110", // S10
  instagramHandle: "@restaurantgeorgien", // S10
  instagramUrl: "https://www.instagram.com/restaurantgeorgien/",
  platforms: [
    { name: "Google", score: "4,6 / 5", count: "725 avis" }, // S1
    { name: "Facebook", score: "4,8 / 5", count: "35 avis" }, // S6
    { name: "TripAdvisor", score: "3,9 / 5", count: "114 avis" }, // S6
  ],
};

export const press = {
  gaultMillau: {
    title: "Au restaurant Pré-Fleuri, à Lausanne, comme en Géorgie",
    outlet: "GaultMillau",
    date: "5 décembre 2019",
    url: "https://www.gaultmillau.ch/fr/romandie-gourmande/au-restaurant-pre-fleuri-a-lausanne-comme-en-georgie-278036",
  }, // S3
  globalDining: {
    title: "Where to eat GEORGIA 🇬🇪 Lausanne: Pré-Fleuri",
    outlet: "Global Dining",
    date: "26 novembre 2024",
    url: "https://www.globaldining.ch/where-to-eat-georgia-lausanne-pre-fleuri/",
  }, // S4
};

// Étapes du scrollytelling. Descriptions : uniquement celles citées par la presse (S3, S4).
export const voyage = [
  {
    key: "khachapuri",
    name: "Khachapuri",
    text: "Une sélection de pains chauds recouverts de fromage, que l'on peut garnir d'un jaune d'œuf à mélanger énergiquement avec le fromage.",
    source: "GaultMillau, 2019",
    price: "Iméréti 21 CHF · Adjari 23 CHF · Mégrouli 25 CHF",
  },
  {
    key: "khinkali",
    name: "Khinkali",
    text: "Plat de fête en Géorgie : de gros raviolis farcis à la viande de bœuf. On mord d'abord pour aspirer le jus, puis on mange la pâte et la farce.",
    source: "GaultMillau, 2019",
    price: "Khinkali 25 CHF · aux champignons 27 CHF",
  },
  {
    key: "satsivi",
    name: "Satsivi",
    text: "Un excellent poulet à la sauce aux noix et aux épices, selon GaultMillau.",
    source: "GaultMillau, 2019",
    price: "23 CHF",
  },
  {
    key: "pkhali",
    name: "Pkhali",
    text: "Pour ouvrir le repas : des aubergines farcies à la pâte de noix et des épinards hachés aux noix, servis en petites cuillerées sur une planche en bois.",
    source: "Global Dining, 2024",
    price: "21 CHF",
  },
] as const;
