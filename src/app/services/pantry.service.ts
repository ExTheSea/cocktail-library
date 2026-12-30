import { computed, Injectable } from '@angular/core';
import { COCKTAILS } from '../data/cocktails';
import { generalSubstitutes, groupOf, INGREDIENT_GROUPS, itemFor } from '../data/ingredients';
import { Cocktail, Ingredient, MixedCocktail } from '../models/cocktail';
import { storedSignal } from './stored-signal';

/** One way to fill an ingredient's place in a drink. */
export interface SwapOption {
  /** Ingredient names, joined with "+" when there are several. */
  key: string;
  parts: Ingredient[];
}

const isRecord = (value: unknown) =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const toOption = (parts: Ingredient[]): SwapOption => ({
  key: parts.map((part) => part.name).join('+'),
  parts,
});

const inRecipes = new Set(
  COCKTAILS.flatMap((cocktail) => cocktail.ingredients.map((i) => itemFor(i.name))),
);

/** Whether an ingredient may go into this drink in place of another. */
function fits(cocktail: Cocktail, original: string, name: string) {
  const group = groupOf(name);
  if (!group || (group === 'alcohol' && !cocktail.isAlcoholic)) return false;
  return !cocktail.ingredients.some(
    (other) => other.name !== original && itemFor(other.name) === itemFor(name),
  );
}

/** The recipe's own ingredient first, then its replacements, best first. */
function optionsFor(cocktail: Cocktail, ingredient: Ingredient): SwapOption[] {
  const { name: original, amount, unit, substitutes = [] } = ingredient;
  const options = [original, ...substitutes, ...generalSubstitutes(original)]
    .map((option) =>
      toOption(typeof option === 'string' ? [{ name: option, amount, unit }] : option),
    )
    .filter(({ parts }) => parts.every((part) => fits(cocktail, original, part.name)));
  return [...new Map(options.map((option) => [option.key, option])).values()];
}

/** What is at home, and how the recipes are adapted to it. */
@Injectable({ providedIn: 'root' })
export class PantryService {
  /** Only what was ticked or unticked by hand; see `has` for the rest. */
  private readonly stock = storedSignal<Partial<Record<string, boolean>>>(
    'cocktail-library.pantry',
    {},
    isRecord,
  );
  /** Chosen option key per cocktail id and recipe ingredient. */
  private readonly swaps = storedSignal<Partial<Record<string, Partial<Record<string, string>>>>>(
    'cocktail-library.swaps',
    {},
    isRecord,
  );
  readonly onlyMakeable = storedSignal<boolean>(
    'cocktail-library.only-makeable',
    false,
    (value) => typeof value === 'boolean',
  );

  /** All drinks, with replacements for what is not at home. */
  readonly drinks = computed(() => COCKTAILS.map((cocktail) => this.mix(cocktail)));
  readonly makeable = computed(() =>
    this.drinks().filter((drink) => !drink.ingredients.some((i) => i.missing)),
  );
  /** The drinks to offer. */
  readonly menu = computed(() => (this.onlyMakeable() ? this.makeable() : this.drinks()));

  private byId = computed(() => new Map(this.drinks().map((drink) => [drink.id, drink])));

  find(id: string | null) {
    return id === null ? undefined : this.byId().get(id);
  }

  /** Ingredients that are only a replacement are not assumed to be at home. */
  has(ingredient: string) {
    const item = itemFor(ingredient);
    return this.stock()[item] ?? inRecipes.has(item);
  }

  hasAll(option: SwapOption) {
    return option.parts.every((part) => this.has(part.name));
  }

  setStock(ingredients: string[], atHome: boolean) {
    this.stock.update((stock) => ({
      ...stock,
      ...Object.fromEntries(ingredients.map((name) => [itemFor(name), atHome])),
    }));
  }

  /** Suggested ways to fill the place of a recipe ingredient, itself included. */
  options(cocktailId: string, original: string): SwapOption[] {
    const found = this.recipe(cocktailId, original);
    return found ? optionsFor(found.cocktail, found.ingredient) : [];
  }

  /** Everything else that could be poured instead, the same kind of ingredient first. */
  others(cocktailId: string, original: string) {
    const found = this.recipe(cocktailId, original);
    // "Two leaves of rum" makes no sense: only liquids can be swapped freely.
    if (!found || found.ingredient.unit !== 'cl') return [];
    const suggested = new Set(
      this.options(cocktailId, original)
        .filter((option) => option.parts.length === 1)
        .map((option) => itemFor(option.key)),
    );
    const own = groupOf(original);
    return INGREDIENT_GROUPS.map(({ group, items }) => ({
      group,
      items: items
        .filter((item) => !suggested.has(item) && fits(found.cocktail, original, item))
        .filter((item) => item !== 'Mint Leaves' && item !== 'Orange Slice')
        .map((item) => (item === 'Lime' ? 'Lime Juice' : item)),
    }))
      .filter(({ items }) => items.length)
      .sort((a, b) => Number(b.group === own) - Number(a.group === own));
  }

  canSwap(cocktailId: string, original: string) {
    return (
      this.options(cocktailId, original).length > 1 || this.others(cocktailId, original).length > 0
    );
  }

  /** The option in use now, chosen or automatic. */
  current(cocktailId: string, original: string) {
    const found = this.recipe(cocktailId, original);
    return found && this.resolve(found.cocktail, found.ingredient).key;
  }

  /** Uses this option from now on. Whoever picks something has it, so it counts as at home. */
  swap(cocktailId: string, original: string, key: string) {
    const parts = this.options(cocktailId, original).find((option) => option.key === key)?.parts;
    this.setStock(parts?.map((part) => part.name) ?? [key], true);
    this.swaps.update((swaps) => {
      const { [original]: _, ...rest } = swaps[cocktailId] ?? {};
      return { ...swaps, [cocktailId]: key === original ? rest : { ...rest, [original]: key } };
    });
  }

  private recipe(cocktailId: string, original: string) {
    const cocktail = COCKTAILS.find(({ id }) => id === cocktailId);
    const ingredient = cocktail?.ingredients.find(({ name }) => name === original);
    return cocktail && ingredient && { cocktail, ingredient };
  }

  /** The chosen option if it is at home, then the best one that is, then what the recipe says. */
  private resolve(cocktail: Cocktail, ingredient: Ingredient): SwapOption {
    const { name, amount, unit } = ingredient;
    const options = optionsFor(cocktail, ingredient);
    const key = this.swaps()[cocktail.id]?.[name];
    if (key) {
      const chosen =
        options.find((option) => option.key === key) ??
        (unit === 'cl' && fits(cocktail, name, key)
          ? toOption([{ name: key, amount, unit }])
          : undefined);
      if (chosen && this.hasAll(chosen)) return chosen;
    }
    return options.find((option) => this.hasAll(option)) ?? toOption([{ name, amount, unit }]);
  }

  private mix(cocktail: Cocktail): MixedCocktail {
    return {
      ...cocktail,
      ingredients: cocktail.ingredients.flatMap((ingredient) =>
        this.resolve(cocktail, ingredient).parts.map((part) => ({
          ...part,
          original: ingredient.name,
          missing: !ingredient.optional && !this.has(part.name),
        })),
      ),
    };
  }
}
