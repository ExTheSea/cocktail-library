import { Language } from '../i18n/language';
import { Cocktail, MixedCocktail } from '../models/cocktail';
import { COCKTAILS } from './cocktails';
import { recipeText, translateTerm } from './translate';

const byId = new Map(COCKTAILS.map((cocktail) => [cocktail.id, cocktail]));

export const findCocktail = (id: string | null) => (id ? byId.get(id) : undefined);

export const FILTERS = [
  'All',
  'Alcohol-free',
  'Rum',
  'Vodka',
  'Gin',
  'Tequila',
  'Whiskey',
] as const;
export type Filter = (typeof FILTERS)[number];

/** Lower case without accents, so "pina" finds "Piña". */
const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** Searches in the given language; English words always work too. */
export function searchCocktails<T extends Cocktail | MixedCocktail = Cocktail>(
  query: string,
  filter: Filter,
  language: Language = 'en',
  cocktails: readonly T[] = COCKTAILS as unknown as T[],
): T[] {
  const words = plain(query).split(/\s+/).filter(Boolean);
  return cocktails.filter((cocktail) => {
    // A swapped drink is found by what the recipe says and by what goes in.
    const ingredients = cocktail.ingredients.flatMap((i) =>
      'original' in i && i.original !== i.name ? [i.name, i.original] : [i.name],
    );
    if (filter === 'Alcohol-free' && cocktail.isAlcoholic) return false;
    if (filter !== 'All' && filter !== 'Alcohol-free') {
      const spirit =
        filter === 'Whiskey' ? /\b(bourbon|whiskey)\b/i : new RegExp(`\\b${filter}\\b`, 'i');
      if (!ingredients.some((name) => spirit.test(name))) return false;
    }
    const terms = [cocktail.category, ...cocktail.tags, ...ingredients];
    const text = plain(
      [
        cocktail.name,
        cocktail.tastingNotes,
        recipeText(cocktail, language).tastingNotes,
        ...terms,
        ...terms.map((term) => translateTerm(term, language)),
      ].join(' '),
    );
    return words.every((word) => text.includes(word));
  });
}
