import { searchCocktails } from './cocktail-lookup';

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
});
