export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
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
  instructions: string[];
  alternatives?: Alternative[];
}

export interface Cocktail extends RecipeText {
  id: string;
  name: string;
  category: string;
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
