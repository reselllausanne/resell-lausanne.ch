export type MenuItem = {
  name: string
  /** Prix en CHF, tel que publié par le restaurant sur TheFork. */
  price: number
  description?: string
  tags?: Array<'vegetarien'>
}

export type MenuCategory = {
  id: string
  label: string
  subtitle: string
  group: 'food' | 'drink'
  items: MenuItem[]
}

/**
 * Carte complète : TheFork, page /menu du restaurant, « Dernière mise à jour 27 janvier 2026 »,
 * prix « fournis par le restaurant ». Relue à la source le 28 novembre 2026 (deux relevés identiques).
 * Textes d'origine conservés (mélange espagnol/français). Corrections typographiques seules :
 * voir SOURCES.md. Aucun prix ajouté, déduit ou arrondi.
 */
export const menu: MenuCategory[] = [
  {
    id: "entradas",
    label: "Entradas",
    subtitle: "Entrées",
    group: "food",
    items: [
      { name: "Salade mixte", price: 8.5, description: "Salade verte, tomates, oignions" },
      { name: "Empanadas de carne de res (4 unités)", price: 15, description: "Empanadas à la viande de boeuf" },
      { name: "Maduros con queso", price: 13, description: "Bananes plantains mûres avec du fromage" },
      { name: "Chicharrón", price: 13, description: "Portion de couenne de porc" }
    ]
  },
  {
    id: "porciones",
    label: "Porciones",
    subtitle: "Accompagnements",
    group: "food",
    items: [
      { name: "Porcion de maduros", price: 8.5, description: "Bananes plantains mûres" },
      { name: "Frijoles", price: 7.5 },
      { name: "Arroz congrí", price: 7.5 },
      { name: "Patatas fritas", price: 7 },
      { name: "Arroz blanco", price: 6.5 }
    ]
  },
  {
    id: "principales",
    label: "Platos principales",
    subtitle: "Plats principaux",
    group: "food",
    items: [
      { name: "Cuba Libre", price: 32.5, description: "Arroz congrí, steak de cerdo encebollado, yuca frita, ensalada y maduros fritos" },
      { name: "Ropa vieja", price: 30, description: "Riz blanc, viande de boeuf effilochée, salade et banane plantain mure." },
      { name: "Chaulafan", price: 28, description: "Riz sauté, boeuf, porc, poulet, crevettes & banane plantain mûre." },
      { name: "Chuleta valluna", price: 32, description: "Steak de cerdo marinado con limon y farina de trigo. Acompañado de arroz blanco y papas fritas" },
      { name: "Dorada frita con arroz", price: 32, description: "Frijoles, arroz blanco y maduro frito" },
      { name: "Dorada frita", price: 29, description: "Ensalada mixta y patatas fritas" },
      { name: "Bandeja paisa", price: 35, description: "Chicharrón, carne mechada, arroz blanco, huevo frito, arepa, chorizo, frijoles, aguacate y maduro frito" },
      { name: "Steak de ternera", price: 35, description: "Arroz blanco, frijoles y maduros" },
      { name: "Pechuga de pollo", price: 28, description: "Pechuga de pollo a la plancha, arroz blanco, frijoles y maduro" },
      { name: "Picanha", price: 35, description: "Salsa chimichurrí, arroz, frijoles y maduro" },
      { name: "Plats végétariens", price: 28, description: "Arroz blanco, frijoles, ensalada verde, patacones y aguacate", tags: ['vegetarien'] },
      { name: "Churrasco de res o cerdo", price: 32, description: "Steak de boeuf o steak de porc, arroz blanco, huevo frito, ensalada mixta y patatas fritas" },
      { name: "Hamburguesa latina (pan o maduro)", price: 25, description: "Banane plantain mûre. Carne de res molida, ensalada, tomate, queso, bacon, piña caramelizada" }
    ]
  },
  {
    id: "weekend",
    label: "Week-end",
    subtitle: "Samedi et dimanche, sur disponibilité",
    group: "food",
    items: [
      { name: "Lomo saltado", price: 35, description: "Steak de ternera saltado con tomates, cebolla y pimientos, acompañado, de arroz blanco, papas fritas y huevo frito" },
      { name: "Sancocho", price: 28, description: "Sopa de carnes o pescados, acompañada de arroz y aguacate" }
    ]
  },
  {
    id: "ninos",
    label: "Menu niños",
    subtitle: "Menu enfants",
    group: "food",
    items: [
      { name: "Nuggets y patatas fritas", price: 12 },
      { name: "Salchipapa", price: 12, description: "Saucisse et frites" },
      { name: "Arroz a la cubana", price: 15, description: "Arroz blanco, salchicha, huevo frito y maduro frito + helado + sirope" }
    ]
  },
  {
    id: "postres",
    label: "Postres",
    subtitle: "Desserts",
    group: "food",
    items: [
      { name: "Tres leches con helado de vainilla", price: 10.5, description: "Gâteau aux trois laits + glace vanille" },
      { name: "Fondant de chocolate con helado de vainilla", price: 10.5, description: "Fondant au chocolat + glace vanille" },
      { name: "Helado de piña", price: 10.5, description: "Glace à l'ananas" },
      { name: "Helado de coco", price: 10.5, description: "Glace à la noix de coco" }
    ]
  },
  {
    id: "cafeteria",
    label: "Cafetería",
    subtitle: "Cafés et boissons chaudes",
    group: "drink",
    items: [
      { name: "Café /expresso / ristreto", price: 3.8 },
      { name: "Renversé", price: 4.8 },
      { name: "Capuccino", price: 4.8 },
      { name: "Chocolat chaud", price: 4.8 },
      { name: "Lait chaud / froid", price: 2.9 },
      { name: "Thé chaud", price: 4.2 }
    ]
  },
  {
    id: "minerales",
    label: "Minerales",
    subtitle: "Boissons sans alcool",
    group: "drink",
    items: [
      { name: "Coca cola / zéro 33cl", price: 5.5 },
      { name: "Thé froid pêche / citron 33 cl", price: 5.5 },
      { name: "Sprite 33 cl", price: 5.5 },
      { name: "Manzana postobon 50 ml", price: 6.5 },
      { name: "Uva postobon 50 ml", price: 6.5 },
      { name: "Colombiana 50 ml", price: 6.5 },
      { name: "Fanta 300 ml", price: 5.5 },
      { name: "San pellegrino 50 cl / panna 50 cl", price: 5.5 }
    ]
  },
  {
    id: "jugos",
    label: "Jugos y batidos",
    subtitle: "Jus naturels et batidos",
    group: "drink",
    items: [
      { name: "Mango", price: 7.5 },
      { name: "Maracuya", price: 7.5 },
      { name: "Guanábana", price: 7.5 },
      { name: "Lulo", price: 7.5 },
      { name: "Guayaba", price: 7.5 },
      { name: "Mora", price: 7.5 }
    ]
  },
  {
    id: "bieres",
    label: "Bières",
    subtitle: "Bières",
    group: "drink",
    items: [
      { name: "Palma de cristal 355ml", price: 8.5 },
      { name: "Cubanero 355ml", price: 8.5 },
      { name: "Corona 355ml", price: 7.5 },
      { name: "Desperados 250ml", price: 6.5 },
      { name: "Moretti 0,3l", price: 4.9 },
      { name: "Moretti 0,5l", price: 9.5 },
      { name: "Erdinger 0,3l", price: 5.9 },
      { name: "Erdinger 0,5l", price: 9.8 },
      { name: "Bière sans alcool 355 ml", price: 7.5 }
    ]
  },
  {
    id: "cocktails",
    label: "Cocktails",
    subtitle: "Cocktails",
    group: "drink",
    items: [
      { name: "Piña colada", price: 18, description: "Rhum, malibu, jus d'ananas, purée de piña colada" },
      { name: "Bleu mojito", price: 14, description: "Rhum, menthe, sucre de canne, citron vert et limonade, blue curaçao" },
      { name: "Aperol spritz", price: 15 },
      { name: "Caipirinha", price: 14, description: "Cachaça, citron vert, sucre de canne, jus de citron" },
      { name: "Bleu hawaï", price: 15, description: "Rhum, malibu, jus d'ananas, purée de piña colada, blue curaçao" },
      { name: "Martini blanc & rouge", price: 9 },
      { name: "Mojito", price: 14, description: "Rhum, menthe, sucre de canne, citron vert et limonade" },
      { name: "Mojitos de frutas", price: 15, description: "Purée passion, fraise et mangue" },
      { name: "Bulldog passion ou fraise", price: 19, description: "Rhum, citron vert, sucre de canne, limonade, bière corona o desperados, purée passion o fraise" },
      { name: "Frozen daiquiri fraise, mangue, fruit de la passion", price: 14, description: "Rhum, citron vert, sucre de canne" },
      { name: "Mojito XXL 1 l", price: 60 }
    ]
  },
  {
    id: "rones",
    label: "Rones",
    subtitle: "Rhums, 4 cl",
    group: "drink",
    items: [
      { name: "Habana club especial", price: 7 },
      { name: "Habana club 3", price: 7 },
      { name: "Habana club 7", price: 7 },
      { name: "Eminente", price: 9.5 },
      { name: "Ron santiago de cuba", price: 9.5 },
      { name: "Bacardi 4", price: 9.5 },
      { name: "Dictador", price: 9.5 },
      { name: "Hechicera", price: 9.5 },
      { name: "Barceló imperial", price: 9.5 },
      { name: "Brugal", price: 9.5 },
      { name: "Santa teresa", price: 9.5 },
      { name: "Flor de caña", price: 9.5 }
    ]
  },
  {
    id: "tequilas",
    label: "Tequilas",
    subtitle: "Tequilas",
    group: "drink",
    items: [
      { name: "Don julio", price: 12 },
      { name: "Sierra", price: 7 }
    ]
  }
]

export const menuMeta = {
  source: 'TheFork',
  url: 'https://www.thefork.ch/restaurant/cuba-libre-restaurant-r806303/menu',
  updatedByRestaurant: '27 janvier 2026',
  readOn: '28 novembre 2026',
  currency: 'CHF'
}

export const priceFmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0$/, '').replace('.', ','))
