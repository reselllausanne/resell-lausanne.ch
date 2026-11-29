/**
 * Faits publics sur CUBA LIBRE. Rien d'autre n'est affiché sur le site.
 * Chaque champ renvoie à une source datée (voir SOURCES.md). Info absente = `null` (« non trouvée »).
 */
export const site = {
  name: 'CUBA LIBRE',
  legalLabel: 'Cuba Libre Restaurant',
  tagline: 'Restaurant & bar latino',
  address: {
    street: 'Place du Tunnel 5',
    zip: '1005',
    city: 'Lausanne',
    country: 'CH',
    full: 'Place du Tunnel 5, 1005 Lausanne'
  },
  geo: { lat: 46.5252874, lon: 6.63513 },
  phone: '+41 21 218 89 75',
  phoneHref: 'tel:+41212188975',
  email: null as string | null,
  officialSite: null as string | null,
  accessibility: null as string | null,
  terrace: null as string | null,
  links: {
    thefork: 'https://www.thefork.ch/restaurant/cuba-libre-restaurant-r806303',
    theforkMenu: 'https://www.thefork.ch/restaurant/cuba-libre-restaurant-r806303/menu',
    instagram: 'https://www.instagram.com/cubalibre_lausanne/',
    mapsPlace:
      'https://www.google.com/maps/place/CUBA+LIBRE/@46.5252874,6.63513,17z/data=!3m1!4b1!4m6!3m5!1s0x478c2f531eb4b7ff:0x2ef1c4d335579da4!8m2!3d46.5252874!4d6.63513!16s%2Fg%2F11rgfx41tt',
    mapsDirections: 'https://www.google.com/maps/dir/?api=1&destination=46.5252874,6.63513',
    osmEmbed: 'https://www.openstreetmap.org/export/embed.html?bbox=6.6324%2C46.5238%2C6.6378%2C46.5268&layer=mapnik&marker=46.5252874%2C6.63513',
    osmPlace: 'https://www.openstreetmap.org/?mlat=46.5252874&mlon=6.63513#map=18/46.5252874/6.63513'
  },
  /** Notes publiques de tiers, relevées le 28 novembre 2026 (TheFork, Google Maps). */
  ratings: {
    thefork: { value: '9,2', outOf: '10', count: 539, readOn: '28 novembre 2026' },
    google: { value: '4,6', outOf: '5', count: 440, readOn: '28 novembre 2026' }
  },
  averagePrice: { chf: 40, note: 'Prix moyen TheFork (entrée/plat ou plat/dessert, hors boissons)' },
  /** Jours 0 = lundi … 6 = dimanche. Plusieurs plages possibles par jour (24:00 = minuit). */
  hours: [
    { day: 'Lundi', slots: [] },
    { day: 'Mardi', slots: [] },
    { day: 'Mercredi', slots: [['12:00', '14:30'], ['18:30', '22:30']] },
    { day: 'Jeudi', slots: [['12:00', '14:30'], ['18:30', '22:30']] },
    { day: 'Vendredi', slots: [['12:00', '24:00']] },
    { day: 'Samedi', slots: [['12:00', '24:00']] },
    { day: 'Dimanche', slots: [['12:00', '23:00']] }
  ] as { day: string; slots: [string, string][] }[],
  hoursSource:
    'Horaires relevés sur Google le 28 novembre 2026. Le samedi (12h–00h) est confirmé par la fiche Maps, la formule « du mercredi au dimanche » par Instagram. Le tableau complet de Maps n’a pas pu être lu : un appel au 021 218 89 75 lève le doute.'
}

export type Site = typeof site
