import { Ingredient } from '../models/cocktail';

/** Adds up the ingredients of several drinks, per name and unit. */
export function sumIngredients<T extends Ingredient>(
  drinks: { ingredients: readonly T[]; count: number }[],
): T[] {
  const totals = new Map<string, T>();
  for (const { ingredients, count } of drinks) {
    for (const ingredient of ingredients) {
      const key = `${ingredient.name}|${ingredient.unit}`;
      const amount = (totals.get(key)?.amount ?? 0) + ingredient.amount * count;
      totals.set(key, { ...ingredient, amount });
    }
  }
  return [...totals.values()];
}

/** How often each name occurs, most first. */
export function tally(names: { name: string; count: number }[]) {
  const counts = new Map<string, number>();
  for (const { name, count } of names) counts.set(name, (counts.get(name) ?? 0) + count);
  return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
}
