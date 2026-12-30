import { searchCocktails } from './cocktail-lookup';
import { COCKTAILS } from './cocktails';

const names = (...args: Parameters<typeof searchCocktails>) =>
  searchCocktails(...args).map((cocktail) => cocktail.name);

describe('searchCocktails', () => {
  it('finds drinks by taste', () => {
    expect(names('minty', 'All')).toContain('Mojito');
  });

  it('finds drinks by ingredient and requires every word', () => {
    expect(names('lime rum', 'All')).toContain('Mojito');
    expect(names('lime nonsense', 'All')).toEqual([]);
  });

  it('ignores accents', () => {
    expect(names('pina', 'All')).toEqual(['Piña Colada']);
  });

  it('filters by spirit', () => {
    expect(names('', 'Whiskey')).toContain('Boulevardier');
    expect(names('', 'Whiskey')).not.toContain('Negroni');
  });

  it.each(COCKTAILS.map((c) => [c.name, c] as const))(
    'lists %s under alcohol-free only if it is',
    (_, cocktail) => {
      expect(cocktail.section === 'alcohol-free').toBe(!cocktail.isAlcoholic);
    },
  );
});
