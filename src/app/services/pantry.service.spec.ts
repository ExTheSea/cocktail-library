import { TestBed } from '@angular/core/testing';
import { ingredientColor } from '../data/ingredient-colors';
import { COCKTAILS } from '../data/cocktails';
import { generalSubstitutes, groupOf, INGREDIENT_GROUPS } from '../data/ingredients';
import { recipeText } from '../data/translate';
import { PantryService } from './pantry.service';
import { ShoppingService } from './shopping.service';

const BEACH = '19';
const PEACH = 'Peach Liqueur';

describe('PantryService', () => {
  let pantry: PantryService;

  beforeEach(() => {
    localStorage.clear();
    pantry = TestBed.inject(PantryService);
  });

  const used = (id: string) => pantry.find(id)!.ingredients.map((i) => i.name);
  const canMake = (id: string) => pantry.makeable().some((drink) => drink.id === id);

  it('starts with every drink possible and no recipe changed', () => {
    expect(pantry.makeable()).toHaveLength(COCKTAILS.length);
    for (const { id, ingredients } of COCKTAILS) {
      expect(used(id)).toEqual(ingredients.map((i) => i.name));
    }
  });

  it('hides drinks with a missing ingredient only when asked to', () => {
    pantry.setStock(['White Rum'], false);
    expect(canMake('1')).toBe(false);
    expect(pantry.menu()).toHaveLength(COCKTAILS.length);

    pantry.onlyMakeable.set(true);
    expect(pantry.menu().some((drink) => drink.id === '1')).toBe(false);
  });

  it('treats limes as lime juice, and ignores optional ingredients', () => {
    pantry.setStock(['Lime', 'Orange Slice'], false);
    expect(canMake('10')).toBe(false);
    expect(canMake('11')).toBe(true);
  });

  it('uses a replacement that is at home', () => {
    pantry.setStock([PEACH, 'Peach Juice'], false);
    expect(canMake(BEACH)).toBe(false);

    pantry.setStock(['Apricot Liqueur'], true);
    expect(canMake(BEACH)).toBe(true);
    expect(used(BEACH)).toContain('Apricot Liqueur');
  });

  it('replaces one ingredient by several', () => {
    pantry.swap(BEACH, PEACH, 'Peach Juice+Amaretto');
    expect(pantry.current(BEACH, PEACH)).toBe('Peach Juice+Amaretto');
    expect(pantry.find(BEACH)!.ingredients).toContainEqual({
      name: 'Amaretto',
      amount: 1.5,
      unit: 'cl',
      original: PEACH,
      missing: false,
    });

    const shopping = TestBed.inject(ShoppingService);
    shopping.change(BEACH, 2);
    expect(shopping.list()).toContainEqual({ name: 'Amaretto', amount: 3, unit: 'cl' });
    expect(shopping.list().map((i) => i.name)).not.toContain(PEACH);
  });

  it('remembers a free choice for one drink and can go back', () => {
    pantry.swap(BEACH, PEACH, 'Aperol');
    expect(used(BEACH)).toContain('Aperol');
    pantry.swap(BEACH, PEACH, PEACH);
    expect(used(BEACH)).toContain(PEACH);
  });

  it('names the replacement in the steps', () => {
    const steps = (id: string, language: 'en' | 'de') =>
      recipeText(pantry.find(id)!, language).instructions;
    expect(steps('1', 'en')[1]).toBe('Add rum and top with soda water.');

    pantry.swap('1', 'White Rum', 'Gin');
    pantry.swap('1', 'Soda Water', 'Prosecco');
    expect(steps('1', 'en')[1]).toBe('Add gin and top with Prosecco.');
    expect(steps('1', 'de')[1]).toBe('Gin hinzugeben und mit Prosecco auffüllen.');
  });

  it('never offers alcohol for an alcohol-free drink', () => {
    const groups = pantry.others('24', 'Pineapple Juice').map(({ group }) => group);
    expect(groups).toContain('juice');
    expect(groups).not.toContain('alcohol');
  });

  it('knows every ingredient and replacement, each with a colour', () => {
    const names = [
      ...INGREDIENT_GROUPS.flatMap(({ items }) => items),
      ...COCKTAILS.flatMap((cocktail) => cocktail.ingredients).flatMap((ingredient) => [
        ingredient.name,
        ...generalSubstitutes(ingredient.name),
        ...(ingredient.substitutes ?? []).flatMap((s) =>
          typeof s === 'string' ? [s] : s.map((part) => part.name),
        ),
      ]),
    ];
    const neutral = ingredientColor('');
    expect(names.filter((n) => !groupOf(n) || ingredientColor(n) === neutral)).toEqual([]);
    expect(new Set(COCKTAILS.map(({ id }) => id)).size).toBe(COCKTAILS.length);
  });
});
