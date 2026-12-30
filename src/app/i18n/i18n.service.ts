import { computed, effect, Injectable } from '@angular/core';
import { findCocktail } from '../data/cocktail-lookup';
import { recipeText, translateTerm } from '../data/translate';
import { Cocktail, Ingredient } from '../models/cocktail';
import { storedSignal } from '../services/stored-signal';
import { formatAmount } from '../shared/amount';
import { isLanguage, Language } from './language';
import { TEXTS } from './texts';

const browserLanguage = (): Language => (/^de\b/i.test(navigator.language) ? 'de' : 'en');

/**
 * The chosen language and everything shown in it. Recipes, orders and the shopping list are kept
 * in English; they are translated only when shown.
 */
@Injectable({ providedIn: 'root' })
export class I18n {
  readonly language = storedSignal<Language>(
    'cocktail-library.language',
    browserLanguage(),
    isLanguage,
  );
  /** Interface texts. */
  readonly t = computed(() => TEXTS[this.language()]);

  constructor() {
    effect(() => {
      document.documentElement.lang = this.language();
      document.title = this.t().appTitle;
    });
  }

  /** An ingredient, glass or garnish. */
  term(english: string) {
    return translateTerm(english, this.language());
  }

  /** A term in running text: German nouns keep their capital. */
  inlineTerm(english: string) {
    return this.language() === 'de' ? this.term(english) : english.toLowerCase();
  }

  recipe(cocktail: Cocktail) {
    return recipeText(cocktail, this.language());
  }

  amount(ingredient: Ingredient, times = 1) {
    return formatAmount(ingredient, times, this.language());
  }

  cocktailName(id: string) {
    return findCocktail(id)?.name ?? this.t().unknownDrink;
  }

  /** Orders without a guest are stored as "Order 3". */
  guest(name: string) {
    return name.replace(/^Order (?=\d+$)/, `${this.t().order} `);
  }
}
