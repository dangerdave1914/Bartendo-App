export const categories = ['Signature', 'Cocktails', 'Beer', 'Wine', 'Shots', 'Non-Alcoholic'] as const
export type Category = typeof categories[number]
export type Drink = {
  name: string; category: Category; price: number; description: string; base: string;
  abv: string; pour: string; glass: string; flavor: string; ingredients: string[];
  method: string; tag?: string; note?: string; sold?: boolean; photo?: string;
}
export type Venue = {
  name: string; kind: string; tagline: string; staff: string[]; color: string; shadow: string; display: string;
  pace: number; limit: number; fee: 'patron' | 'venue'; month: number; open: boolean; menu: Drink[];
}
export type Line = { index: number; count: number; options: string[]; price: number }
export type Order = {
  number: number; patron: string; identity: number | null; placed: number;
  items: (Line & { name: string })[]; subtotal: number; fee: number; tip: number; tipTo: string;
  stage: 'new' | 'making' | 'ready' | 'done'; maker?: string; sealed: boolean;
}
export const patrons = [
  { name: 'Jordan Reyes', short: 'Jordan R.', initials: 'JR', last4: '4417', verified: true },
  { name: 'Sam Whitfield', short: 'Sam W.', initials: 'SW', last4: '8830', verified: false },
]
export const stages = [
  { key: 'new', label: 'In line', column: 'New orders' },
  { key: 'making', label: 'Being made', column: 'Making' },
  { key: 'ready', label: 'Ready for pickup', column: 'Ready for pickup' },
  { key: 'done', label: 'Picked up', column: 'Picked up' },
] as const
const photo = (file: string) => `/drinks/${file}.webp`
const drink = (name: string, price: number, category: Category, file: string, base: string, abv: string, pour: string, glass: string, flavor: string, ingredients: string[], tag?: string): Drink => ({
  name, price, category, base, abv, pour, glass, flavor, ingredients, tag,
  description: ingredients.map(item => item.replace(/^[\d.]+ (?:oz |tsp |dashes )?/, '')).join(' · '),
  photo: file ? photo(file) : undefined, method: '',
})
const venueDefaults = { open: true, fee: 'patron' as const }
export const makeVenues = (ember: Drink[]): Venue[] => [
  { ...venueDefaults, name: 'Casa Agave', kind: 'Tequila & mezcal bar', tagline: 'Tequila, mezcal, and a patio that stays open late.', staff: ['Lupe', 'Marco', 'Dani'], color: '#f5c777', shadow: '#17284b', display: 'DM Serif Display', pace: 30, limit: 2, month: 112, menu: [
    { ...ember[1], name: 'Paloma', price: 11, photo: photo('paloma'), description: 'Blanco tequila, grapefruit, fresh lime & a salted rim', base: 'Tequila', flavor: 'Citrus', ingredients: ['2 oz blanco tequila', '1 oz grapefruit juice', '0.5 oz lime juice', '2 oz grapefruit soda', '1 grapefruit wheel'], method: 'Shake the tequila and juices over ice. Strain into a salt-rimmed highball, top with soda and garnish with grapefruit.' },
    { ...ember[2], name: 'Casa Margarita', price: 12, photo: photo('3'), description: 'Reposado, orange liqueur, fresh lime & a Tajín rim', ingredients: ['2 oz reposado tequila', '1 oz lime juice', '0.75 oz orange liqueur', '1 tsp Tajín'], method: 'Shake with ice and strain into a chilled, Tajín-rimmed coupe.' },
    { ...ember[4], name: 'Mezcal Negroni', price: 14, category: 'Signature', base: 'Mezcal', photo: photo('5'), description: 'Mezcal, Campari, sweet vermouth & orange peel', ingredients: ['1 oz mezcal', '1 oz Campari', '1 oz sweet vermouth', '1 orange twist'], tag: 'House specialty' },
    drink('Michelada', 9, 'Beer', '', 'Lager', '4.2%', '12 oz', 'Pint', 'Spicy', ['12 oz Mexican lager', '1 oz lime juice', '2 dashes hot sauce', 'Chile salt']),
    drink('Reposado, neat', 10, 'Shots', '10', 'Tequila', '40%', '1.5 oz', 'Shot', 'Oaky', ['1.5 oz reposado tequila', '1 orange slice']),
    drink('Agua de Jamaica', 5, 'Non-Alcoholic', '12', 'Hibiscus', '0%', '8 oz', 'Highball', 'Floral', ['6 oz hibiscus tea', '1 oz lime juice', '1 oz cane syrup']),
  ] },
  { ...venueDefaults, name: 'The Rusty Nail', kind: 'Neighborhood dive', tagline: 'Cold beer, loud jukebox, no dress code.', staff: ['Big Mike', 'Rhonda', 'Tee'], color: '#ffab96', shadow: '#512725', display: 'Permanent Marker', pace: 15, limit: 3, fee: 'venue', month: 88, menu: [
    drink('Rusty Nail', 9, 'Signature', '', 'Scotch', '31%', '2 oz', 'Rocks', 'Rich', ['1.5 oz Scotch', '0.5 oz Drambuie', '1 large ice cube'], 'House specialty'),
    drink('Whiskey & Coke', 7, 'Cocktails', '', 'Whiskey', '10%', '1.5 oz', 'Highball', 'Sweet', ['1.5 oz whiskey', '4 oz cola', '1 lime wedge']),
    drink('Vodka soda', 6, 'Cocktails', '', 'Vodka', '10%', '1.5 oz', 'Highball', 'Crisp', ['1.5 oz vodka', '4 oz soda water', '1 lime wedge']),
    drink('Domestic can', 4, 'Beer', '', 'Lager', '4.2%', '12 oz', 'Can', 'Crisp', ['12 oz domestic lager']),
    drink('Boilermaker', 8, 'Beer', '', 'Lager', '5%', '12 oz', 'Pint', 'Malty', ['12 oz draft beer', '1 oz well whiskey']),
    drink('Root beer', 3, 'Non-Alcoholic', '', 'Soda', '0%', '12 oz', 'Bottle', 'Sweet', ['12 oz root beer']),
  ] },
  { ...venueDefaults, name: 'Nineteen Up', kind: 'Rooftop lounge', tagline: 'Nineteen floors up. Cocktails until the skyline goes dark.', staff: ['Nia', 'Theo', 'Ren'], color: '#f6bbdd', shadow: '#412c56', display: 'Italiana', pace: 30, limit: 2, month: 140, menu: [
    { ...ember[0], name: 'Smoked Old Fashioned', price: 18, photo: photo('1'), tag: 'House specialty', description: 'Bourbon, demerara, bitters & applewood smoke' },
    drink('French 75', 15, 'Cocktails', '9', 'Gin', '15%', '1 oz', 'Flute', 'Dry', ['1 oz gin', '0.5 oz lemon juice', '0.5 oz simple syrup', '3 oz brut']),
    { ...ember[3], price: 16, photo: photo('4') },
    drink('Aperol Spritz', 14, 'Cocktails', '', 'Aperol', '10%', '2 oz', 'Wine', 'Bitter', ['2 oz Aperol', '3 oz prosecco', '1 oz soda water', '1 orange slice']),
    drink('Rosé, by the glass', 13, 'Wine', '', 'Rosé', '12%', '5 oz', 'Wine', 'Dry', ['5 oz Provence rosé']),
    drink('Yuzu Spritz', 9, 'Non-Alcoholic', '', 'Yuzu', '0%', '8 oz', 'Flute', 'Citrus', ['1 oz yuzu', '1 oz elderflower syrup', '6 oz soda water']),
  ] },
  { ...venueDefaults, name: 'The Ember Room', kind: 'Cocktail bar', tagline: 'Smoke, citrus, and one more round.', staff: ['Alex', 'Cam', 'Jules'], color: '#ffc174', shadow: '#42281e', display: 'Space Grotesk', pace: 15, limit: 2, month: 96,
    menu: ember.map((item, i) => ({ ...item, photo: photo(i === 1 ? 'paloma' : String(i + 1)) })),
  },
]

export function makeQueue(venue: Venue, now: number): Order[] {
  return [venue.menu[0], venue.menu[1]].map((drink, index) => ({
    number: 101 + index, patron: index === 0 ? 'Dee M.' : 'Chris P.', identity: null,
    placed: now - (index === 0 ? 6 : 2) * 60_000,
    items: [{ index, count: 1, options: [], price: drink.price, name: drink.name }],
    subtotal: drink.price, fee: venue.fee === 'patron' ? 1 : 0, tip: index === 0 ? 3 : 2,
    tipTo: 'maker', stage: index === 0 ? 'making' : 'new', maker: index === 0 ? venue.staff[1] : undefined, sealed: false,
  }))
}
