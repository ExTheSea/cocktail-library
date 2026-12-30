import { Language } from '../i18n/language';
import { Cocktail, RecipeText } from '../models/cocktail';
import { COCKTAILS_DE } from './cocktails.de';
import { TERMS_DE } from './terms.de';

/** Both fall back to English when a translation is missing. */
export const translateTerm = (english: string, language: Language) =>
  language === 'de' ? (TERMS_DE[english] ?? english) : english;

export const recipeText = (cocktail: Cocktail, language: Language): RecipeText =>
  language === 'de' ? (COCKTAILS_DE[cocktail.id] ?? cocktail) : cocktail;
