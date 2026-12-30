export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
}

export interface Cocktail {
  id: string;
  name: string;
  category: string;
  /** Emoji shown as the cocktail's picture. */
  image: string;
  /** Tailwind background class, e.g. `bg-green-100`. */
  color: string;
  isAlcoholic: boolean;
  description: string;
  tastingNotes: string;
  strength: number;
  difficulty: 'easy' | 'medium' | 'hard';
  glassType: string;
  garnish: string;
  tags: string[];
  ingredients: Ingredient[];
  instructions: string[];
}
