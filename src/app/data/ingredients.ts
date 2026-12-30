/** Shelves of the ingredient list, in the order they are shown. */
export const GROUPS = ['alcohol', 'juice', 'mixer', 'sweet', 'fresh'] as const;
export type Group = (typeof GROUPS)[number];

/** Every ingredient that can be ticked as being at home. */
const BY_GROUP: Record<Group, string[]> = {
  alcohol: [
    'White Rum',
    'Dark Rum',
    'Vodka',
    'Citron Vodka',
    'Gin',
    'Tequila',
    'Bourbon',
    'Rye Whiskey',
    'Cointreau',
    'Triple Sec',
    'Campari',
    'Aperol',
    'Sweet Vermouth',
    'Vermouth',
    'Peach Liqueur',
    'Apricot Liqueur',
    'Coffee Liqueur',
    'Amaretto',
    'Prosecco',
    'Sparkling Wine',
  ],
  juice: [
    'Lime',
    'Lemon Juice',
    'Orange Juice',
    'Pineapple Juice',
    'Cranberry Juice',
    'Grapefruit Juice',
    'Peach Juice',
    'Apricot Juice',
    'Passion Fruit Juice',
  ],
  mixer: ['Soda Water', 'Tonic Water', 'Ginger Ale', 'Ginger Beer', 'Cola', 'Grapefruit Soda'],
  sweet: [
    'Sugar',
    'Brown Sugar',
    'Sugar Syrup',
    'Agave Syrup',
    'Honey',
    'Grenadine',
    'Lime Syrup',
    'Passion Fruit Syrup',
    'Orgeat (Almond Syrup)',
    'Coffee Syrup',
  ],
  fresh: ['Mint Leaves', 'Orange Slice', 'Fresh Espresso', 'Cream of Coconut', 'Cream', 'Milk'],
};

/** Recipe ingredients that come from the same item: whoever has limes has lime juice. */
const SAME_ITEM: Record<string, string> = {
  'Lime Juice': 'Lime',
  'Lime Wedge': 'Lime',
  'Blanco Tequila': 'Tequila',
};

/** Replacements that work in any recipe, in the same amount, best first. */
const SUBSTITUTES: Record<string, string[]> = {
  Cointreau: ['Triple Sec'],
  'Citron Vodka': ['Vodka'],
  Campari: ['Aperol'],
  Bourbon: ['Rye Whiskey'],
  Prosecco: ['Sparkling Wine'],
  'Peach Liqueur': ['Apricot Liqueur'],
  'Peach Juice': ['Apricot Juice'],
  'Ginger Ale': ['Ginger Beer'],
  'Ginger Beer': ['Ginger Ale'],
  Sugar: ['Sugar Syrup', 'Brown Sugar'],
  'Brown Sugar': ['Sugar'],
  'Sugar Syrup': ['Agave Syrup', 'Sugar'],
  'Agave Syrup': ['Sugar Syrup', 'Honey'],
  Honey: ['Agave Syrup'],
  'Coffee Syrup': ['Sugar Syrup'],
};

const groups = new Map(
  GROUPS.flatMap((group) => BY_GROUP[group].map((name) => [name, group] as const)),
);

export const INGREDIENT_GROUPS = GROUPS.map((group) => ({ group, items: BY_GROUP[group] }));

/** The item to have at home for a recipe ingredient. */
export const itemFor = (ingredient: string) => SAME_ITEM[ingredient] ?? ingredient;

/** Undefined for unknown ingredients. */
export const groupOf = (ingredient: string) => groups.get(itemFor(ingredient));

export const generalSubstitutes = (ingredient: string) => SUBSTITUTES[ingredient] ?? [];
