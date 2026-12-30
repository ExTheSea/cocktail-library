import { RecipeText } from '../models/cocktail';
import { formatAmount } from '../shared/amount';
import { searchCocktails } from './cocktail-lookup';
import { COCKTAILS } from './cocktails';
import { COCKTAILS_DE } from './cocktails.de';
import { INGREDIENT_GROUPS } from './ingredients';
import { TERMS_DE } from './terms.de';
import { recipeText } from './translate';

describe('German translation', () => {
  it.each(COCKTAILS.map((cocktail) => [cocktail.name, cocktail] as const))(
    'covers %s',
    (_, cocktail) => {
      const german = COCKTAILS_DE[cocktail.id];
      expect(german).toBeDefined();
      expect(german.instructions).toHaveLength(cocktail.instructions.length);

      const shape = (text: RecipeText) =>
        text.alternatives?.map((a) => [a.ingredient, a.options.length]);
      expect(shape(german)).toEqual(shape(cocktail));

      const names = cocktail.ingredients.map((i) => i.name);
      const marked = (steps: string[]) =>
        steps.map((step) => [...step.matchAll(/\{([^|}]+)\|/g)].map((match) => match[1]).sort());
      expect(marked(german.instructions)).toEqual(marked(cocktail.instructions));
      expect(
        marked(cocktail.instructions)
          .flat()
          .filter((name) => !names.includes(name)),
      ).toEqual([]);
      for (const language of ['en', 'de'] as const) {
        expect(recipeText(cocktail, language).instructions.join()).not.toMatch(/[{|}]/);
      }
      for (const { ingredient } of cocktail.alternatives ?? []) expect(names).toContain(ingredient);

      const terms = [
        ...names,
        cocktail.glassType,
        cocktail.garnish,
        cocktail.category,
        ...cocktail.tags,
      ];
      expect(terms.filter((term) => !(term in TERMS_DE))).toEqual([]);
    },
  );

  it('covers the ingredient list', () => {
    const items = INGREDIENT_GROUPS.flatMap(({ items }) => items);
    expect(items.filter((item) => !(item in TERMS_DE))).toEqual([]);
  });

  it('is searched together with English', () => {
    const names = (query: string) =>
      searchCocktails(query, 'All', 'de').map((cocktail) => cocktail.name);
    expect(names('minzig limettensaft')).toContain('Mojito');
    expect(names('lime rum')).toContain('Mojito');
    expect(names('kaffee')).toEqual(
      expect.arrayContaining(['Espresso Martini', 'Virgin Espresso Martini']),
    );
    expect(names('kaffee')).not.toContain('Mojito');
  });

  it('formats amounts', () => {
    expect(formatAmount({ name: '', amount: 1.5, unit: 'cl' }, 1, 'de')).toBe('1,5 cl');
    expect(formatAmount({ name: '', amount: 6, unit: 'leaves' }, 2, 'de')).toBe('12 Blätter');
    expect(formatAmount({ name: '', amount: 0.5, unit: 'whole' }, 1, 'de')).toBe('½');
  });
});
