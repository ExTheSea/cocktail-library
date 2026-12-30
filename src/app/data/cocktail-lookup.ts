import { Cocktail } from '../models/cocktail';
import { COCKTAILS } from './cocktails';

const byId = new Map(COCKTAILS.map((cocktail) => [cocktail.id, cocktail]));

export const findCocktail = (id: string | null) => (id ? byId.get(id) : undefined);

export const cocktailName = (id: string) => findCocktail(id)?.name ?? 'Unknown drink';

export const FILTERS = ['All', 'Alcohol-free', 'Rum', 'Vodka', 'Gin', 'Tequila'] as const;
export type Filter = (typeof FILTERS)[number];

export function searchCocktails(query: string, filter: Filter): Cocktail[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return COCKTAILS.filter((cocktail) => {
    const ingredients = cocktail.ingredients.map((i) => i.name.toLowerCase());
    if (filter === 'Alcohol-free' && cocktail.isAlcoholic) return false;
    if (filter !== 'All' && filter !== 'Alcohol-free') {
      const spirit = new RegExp(`\\b${filter}\\b`, 'i');
      if (!ingredients.some((name) => spirit.test(name))) return false;
    }
    const text = [cocktail.name, cocktail.category, cocktail.tastingNotes, ...cocktail.tags, ...ingredients]
      .join(' ')
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
}
