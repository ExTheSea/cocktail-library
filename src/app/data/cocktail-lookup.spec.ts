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
});
