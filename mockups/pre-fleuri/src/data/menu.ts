// Source des plats et prix : agrégateur tiers speisekarte.menu (S5), relevé le 2026-11-28.
// Prix non confirmés par le restaurant. Les plats sans prix relevé n'affichent pas de prix.
export type Category =
  | "Entrées"
  | "Khachapuri et pains farcis"
  | "Khinkali"
  | "Soupes"
  | "Plats chauds"
  | "Grillades";

export type Dish = {
  name: string;
  price?: number;
  category: Category;
  note?: string;
};

export const categories: Category[] = [
  "Entrées",
  "Khachapuri et pains farcis",
  "Khinkali",
  "Soupes",
  "Plats chauds",
  "Grillades",
];

export const dishes: Dish[] = [
  { name: "Pkhali", price: 21, category: "Entrées", note: "Aubergines fourrées et épinards hachés aux noix (Global Dining)" },
  { name: "Satsivi", price: 23, category: "Entrées", note: "Poulet en sauce aux noix et aux épices (GaultMillau)" },
  { name: "Salade géorgienne", price: 17, category: "Entrées" },

  { name: "Khachapuri Iméréti", price: 21, category: "Khachapuri et pains farcis", note: "Pain au fromage (description générale de GaultMillau pour les khachapuri)" },
  { name: "Khachapuri Adjaruli", price: 23, category: "Khachapuri et pains farcis", note: "Pain au fromage, avec œuf selon Global Dining (garniture non garantie)" },
  { name: "Khachapuri Mégrouli", price: 25, category: "Khachapuri et pains farcis", note: "Pain au fromage (description générale de GaultMillau pour les khachapuri)" },
  { name: "Lobiani", price: 23, category: "Khachapuri et pains farcis" },

  { name: "Khinkali", price: 25, category: "Khinkali", note: "Gros raviolis au bœuf (GaultMillau)" },
  { name: "Khinkali aux champignons", price: 27, category: "Khinkali" },

  { name: "Khartcho", price: 27, category: "Soupes" },
  { name: "Tchikhirtma", price: 26, category: "Soupes" },
  { name: "Khachi", price: 35, category: "Soupes" },

  { name: "Lobio", price: 19, category: "Plats chauds" },
  { name: "Tolma", price: 27, category: "Plats chauds" },
  { name: "Champignons au fromage", price: 25, category: "Plats chauds" },
  { name: "Tchkmerouli", price: 25, category: "Plats chauds" },
  { name: "Tchachouchouli", price: 27, category: "Plats chauds" },
  { name: "Tchakhokhbili", price: 26, category: "Plats chauds" },
  { name: "Crêpes à la viande", price: 23, category: "Plats chauds" },
  { name: "Coquelet rôti à la géorgienne", price: 29, category: "Plats chauds" },
  { name: "Odjakhouri", price: 35, category: "Plats chauds" },

  { name: "Lulya kebab", category: "Grillades", note: "Brochette d’agneau (Global Dining). Prix non relevé." },
  { name: "Chachlik", price: 37, category: "Grillades" },
  { name: "Côtelettes d’agneau", price: 41, category: "Grillades" },
];

// Noms de vins géorgiens relevés sur la carte (S5), sans millésime ni prix.
export const wines = [
  "Kindzmarauli",
  "Khvanchkara",
  "Mukuzani",
  "Saperavi (Marani)",
  "Saperavi-Cabernet",
  "Kondoli Saperavi",
  "Saperavi-Merlot",
  "Marani Tsinandali (blanc)",
];
