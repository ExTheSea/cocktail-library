# Cocktail library

Angular app for browsing cocktail recipes, taking orders, working through the bar queue and
generating a shopping list. Published at <https://exthesea.github.io/cocktail-library/>.

## Develop

```bash
npm install
npm start          # http://localhost:4200
npm test
```

Recipes live in `src/app/data/cocktails.ts`. The drinks are drawn from that data: `glassType` picks
the glass, ingredients in `cl` become its layers, and `garnish` goes on the rim. When you add a new
ingredient, give it a colour in `src/app/data/ingredient-colors.ts`. The older `image` and `color`
fields are no longer shown.

Optional `alternatives` say what can replace an ingredient.

## Languages

The app is in English and German; the switch is at the top of the menu. It starts in the browser's
language and remembers the choice. Data stays in English and is translated when shown:

- interface texts: `src/app/i18n/texts.ts`
- recipe texts, by cocktail id: `src/app/data/cocktails.de.ts`
- ingredients, glasses, garnishes and tags: `src/app/data/terms.de.ts`

`npm test` fails when a recipe or term has no German translation.

## Orders

A drink goes from waiting (made in Bar) to ready (brought out in Orders) to served. Orders, the
order being taken and the shopping list are kept in the browser's `localStorage`: they survive a
reload and sync between tabs, but not between devices.

## Publish to GitHub Pages

```bash
npm run build:pages
```

This replaces the contents of `docs/`; commit and push it to publish. Don't edit `docs/` by hand.
`404.html` is a copy of `index.html`, so that deep links like `/cocktail-library/shop` work.
