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
the glass, ingredients in `cl` become its layers, and `garnish` goes on the rim. `section` is the menu
heading it is listed under. When you add a new
ingredient, add it to the list in `src/app/data/ingredients.ts` and give it a colour in
`src/app/data/ingredient-colors.ts`. The older `image` and `color`
fields are no longer shown.

Optional `alternatives` explain in words what can replace an ingredient.

### What is at home

"My ingredients" records what is at home; "Only what I can make" hides every drink with something
missing. A drink still counts when a replacement is at home, and is then shown with it everywhere,
including the bar and the shopping list. Replacements come from:

- `SUBSTITUTES` in `ingredients.ts`, for swaps that work in any recipe
- `substitutes` on an ingredient in `cocktails.ts`, for one recipe; a list of ingredients with
  amounts replaces one ingredient by several
- "Swap" on the recipe page, where any ingredient can be picked and is remembered

In the steps, write `{Dark Rum|the rum}` where an ingredient is named, in both languages, so that a
swap changes the text too.

Mark an ingredient `optional` when the drink works without it. Ingredients that are only used as
replacements start as not at home, all others as at home.

## Languages

The app is in English and German; the switch is at the top of the menu. It starts in the browser's
language and remembers the choice. Data stays in English and is translated when shown:

- interface texts: `src/app/i18n/texts.ts`
- recipe texts, by cocktail id: `src/app/data/cocktails.de.ts`
- ingredients, glasses, garnishes and tags: `src/app/data/terms.de.ts`

`npm test` fails when a recipe or term has no German translation.

## Orders

A drink goes from waiting (made in Bar) to ready to served. Bar makes the same drink in one batch,
also when notes differ, and lists ready drinks per guest until they are marked as served. "What you
need" adds up glasses, garnishes and ingredients of everything still to make.

"Guest list" on the order screen keeps everyone's name; before an evening, tap who is here. Names
typed while taking an order are added. A guest's last order is kept with the name, for "Same again".
A name is always optional, and can be added or corrected after the order was sent. Orders, the
order being taken, guests, the shopping list, ingredients at home and swaps are kept in the browser's `localStorage`: they survive a
reload and sync between tabs, but not between devices.

### Guest view

"Guest view" on the menu is for handing the phone to guests: only the drinks that can be made, without
navigation, orders, ingredients at home or swaps. The other screens can't be opened until "Leave guest
view" at the bottom is confirmed. Guests can order a drink under their name, with a note; it goes straight to the bar
and leaves the order the host is taking alone. It is a guard against stray taps, not a lock.

## Publish to GitHub Pages

```bash
npm run build:pages
```

This replaces the contents of `docs/`; commit and push it to publish. Don't edit `docs/` by hand.
`404.html` is a copy of `index.html`, so that deep links like `/cocktail-library/shop` work.
