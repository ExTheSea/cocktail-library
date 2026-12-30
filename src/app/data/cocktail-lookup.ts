import { Language } from '../i18n/language';
import { Cocktail } from '../models/cocktail';
import { COCKTAILS } from './cocktails';
import { recipeText, translateTerm } from './translate';

const byId = new Map(COCKTAILS.map((cocktail) => [cocktail.id, cocktail]));

export const findCocktail = (id: string | null) => (id ? byId.get(id) : undefined);

export const FILTERS = ['All', 'Alcohol-free', 'Rum', 'Vodka', 'Gin', 'Tequila'] as const;
export type Filter = (typeof FILTERS)[number];

/** Searches in the given language; English words always work too. */
export function searchCocktails(
  query: string,
  filter: Filter,
  language: Language = 'en',
): Cocktail[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return COCKTAILS.filter((cocktail) => {
    const ingredients = cocktail.ingredients.map((i) => i.name.toLowerCase());
    if (filter === 'Alcohol-free' && cocktail.isAlcoholic) return false;
    if (filter !== 'All' && filter !== 'Alcohol-free') {
      const spirit = new RegExp(`\\b${filter}\\b`, 'i');
      if (!ingredients.some((name) => spirit.test(name))) return false;
    }
    const terms = [cocktail.category, ...cocktail.tags, ...cocktail.ingredients.map((i) => i.name)];
    const text = [
      cocktail.name,
      cocktail.tastingNotes,
      recipeText(cocktail, language).tastingNotes,
      ...terms,
      ...terms.map((term) => translateTerm(term, language)),
    ]
      .join(' ')
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
}
