import { Language } from '../i18n/language';
import { Cocktail, MixedCocktail, RecipeText } from '../models/cocktail';
import { COCKTAILS_DE } from './cocktails.de';
import { TERMS_DE } from './terms.de';

/** Both fall back to English when a translation is missing. */
export const translateTerm = (english: string, language: Language) =>
  language === 'de' ? (TERMS_DE[english] ?? english) : english;

const BRANDS = /^(Aperol|Campari|Cointreau|Prosecco)$/;

/** An ingredient in running text: no note in brackets, lower case unless a name or German. */
function inText(english: string, language: Language) {
  const name = translateTerm(english, language).replace(/ \(.*\)$/, '');
  return language === 'de' || BRANDS.test(name) ? name : name.toLowerCase();
}

/** Fills in the ingredients of a step, see `RecipeText.instructions`. */
function fillStep(step: string, cocktail: Cocktail | MixedCocktail, language: Language) {
  return step.replace(/\{([^|}]+)\|([^}]+)\}/g, (_, original: string, text: string, at: number) => {
    const used = cocktail.ingredients
      .filter((i) => 'original' in i && i.original === original)
      .map((i) => i.name);
    if (!used.length || (used.length === 1 && used[0] === original)) return text;
    const names = used
      .map((name) => inText(name, language))
      .join(language === 'de' ? ' und ' : ' and ');
    return at === 0 ? names[0].toUpperCase() + names.slice(1) : names;
  });
}

/** The recipe's texts, with steps that name what really goes in. */
export function recipeText(cocktail: Cocktail | MixedCocktail, language: Language): RecipeText {
  const text: RecipeText = language === 'de' ? (COCKTAILS_DE[cocktail.id] ?? cocktail) : cocktail;
  return {
    ...text,
    instructions: text.instructions.map((step) => fillStep(step, cocktail, language)),
  };
}
