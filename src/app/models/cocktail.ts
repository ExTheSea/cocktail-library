export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
  /**
   * Replacements for this recipe, best first, before the general ones in `ingredients.ts`. A name
   * means the same amount; a list gives the amounts and can combine several ingredients.
   */
  substitutes?: (string | Ingredient[])[];
  /** The drink works without it, so it never counts as missing. */
  optional?: boolean;
}

/** Ways to replace one ingredient. Amounts are for one drink. */
export interface Alternative {
  /** Name of the ingredient as in `ingredients`, in English in every language. */
  ingredient: string;
  options: string[];
}

/** The parts of a recipe that are written out per language. */
export interface RecipeText {
  description: string;
  tastingNotes: string;
  /**
   * `{Dark Rum|the rum}` reads "the rum", or names the replacement when Dark Rum is swapped. The
   * part before the bar is the recipe's ingredient, in English in every language.
   */
  instructions: string[];
  alternatives?: Alternative[];
}

/** Headings of the menu, in the order they are shown. */
export const MENU_SECTIONS = [
  'fizzy',
  'sour',
  'fruity',
  'bitter',
  'coffee',
  'alcohol-free',
] as const;
export type MenuSection = (typeof MENU_SECTIONS)[number];

export interface Cocktail extends RecipeText {
  id: string;
  name: string;
  category: string;
  /** Where the drink is on the menu. */
  section: MenuSection;
  /** Emoji shown as the cocktail's picture. */
  image: string;
  /** Tailwind background class, e.g. `bg-green-100`. */
  color: string;
  isAlcoholic: boolean;
  strength: number;
  difficulty: 'easy' | 'medium' | 'hard';
  glassType: string;
  garnish: string;
  tags: string[];
  ingredients: Ingredient[];
}

/** An ingredient as it will be used, after swaps. */
export interface MixedIngredient extends Ingredient {
  /** Name in the recipe; differs from `name` when swapped. */
  original: string;
  missing: boolean;
}

/** A recipe adapted to what is at home. */
export interface MixedCocktail extends Cocktail {
  ingredients: MixedIngredient[];
}
