import { Language } from './language';

const EN = {
  appTitle: 'Cocktail library',
  languageLabel: 'Language',
  undo: 'Undo',
  drinks: (count: number) => `${count} ${count === 1 ? 'drink' : 'drinks'}`,
  unknownDrink: 'Unknown drink',
  /** Name for an order without a guest, followed by a number. */
  order: 'Order',

  nav: {
    main: 'Main',
    menu: 'Menu',
    orders: 'Orders',
    bar: 'Bar',
    shopping: 'Shopping',
    readyToServe: 'ready to serve',
    toMake: 'to make',
  },

  filter: {
    placeholder: 'Name, ingredient or taste',
    label: 'Search drinks by name, ingredient or taste',
    options: {
      All: 'All',
      'Alcohol-free': 'Alcohol-free',
      Rum: 'Rum',
      Vodka: 'Vodka',
      Gin: 'Gin',
      Tequila: 'Tequila',
      Whiskey: 'Whiskey',
    },
  },

  pantry: {
    onlyMakeable: (count: number) => `Only what I can make (${count})`,
    open: 'My ingredients',
    title: 'What is at home?',
    hint: 'Tick what you have. Drinks that work with a replacement stay on the menu.',
    groups: {
      alcohol: 'Spirits, liqueurs and wine',
      juice: 'Fruit and juice',
      mixer: 'Fizzy drinks',
      sweet: 'Sugar and syrup',
      fresh: 'Fresh and other',
    },
    haveAll: 'Have all',
    haveNone: 'Have none',
    show: (count: number) => `Show ${count} ${count === 1 ? 'drink' : 'drinks'} I can make`,
    close: 'Close',
    missing: (names: string) => `Missing: ${names}`,
    notAtHome: 'Not at home',
    insteadOf: (name: string) => `Instead of ${name}`,
    swap: 'Swap',
    swapLabel: (name: string) => `Swap ${name}`,
    swapHint: 'Your choice is remembered and marked as at home.',
    other: 'Something else …',
  },

  guestName: {
    add: 'Add name',
    change: 'Change',
    placeholder: 'Who is it for?',
    label: (name: string) => `Name for this order, now ${name}`,
  },

  stepper: {
    less: (name: string) => `One less ${name}`,
    more: (name: string) => `One more ${name}`,
  },

  time: {
    justNow: 'Just now',
    minutes: (minutes: number) => `${minutes} min`,
    hours: (hours: number, minutes: number) => `${hours} h ${minutes} min`,
  },

  change: {
    waiting: (what: string) => `${what} back in the queue`,
    ready: (what: string) => `${what} ready`,
    served: (what: string) => `${what} served`,
    cancelled: (what: string) => `${what} cancelled`,
    servedCleared: 'Served orders cleared',
  },

  browse: {
    title: 'Cocktails',
    noMatch: 'No drinks match this search.',
    noMatchHint: 'Try an ingredient, such as lime or rum.',
    showAll: 'Show all drinks',
  },

  recipe: {
    back: 'All cocktails',
    glass: 'Glass',
    garnish: 'Garnish',
    strength: 'Strength',
    strengths: ['Light', 'Medium', 'Strong'],
    alcoholFree: 'Alcohol-free',
    difficulty: 'Difficulty',
    difficulties: { easy: 'Easy', medium: 'Medium', hard: 'Hard' },
    ingredients: 'Ingredients',
    alternatives: 'Alternatives',
    alternativesPerDrink: 'Alternatives (amounts per drink)',
    method: 'Method',
    addToOrder: 'Add to order',
    finishOrder: 'Finish the order',
    missing: 'No recipe here',
    missingHint: 'The link may be old, or the drink was removed.',
    seeAll: 'See all cocktails',
  },

  shopping: {
    title: 'Shopping list',
    intro: 'Set how many of each drink you plan to make. The list adds up what you need.',
    drinks: 'Drinks',
    toBuy: 'What to buy',
    forDrinks: (count: number) => `For ${count} ${count === 1 ? 'drink' : 'drinks'}`,
    copy: 'Copy list',
    copied: 'List copied',
    copyFailed: 'The browser blocked copying. Select the list and copy it by hand.',
    clear: 'Start over',
    empty: 'Nothing on the list yet',
    emptyHint: 'Add a drink to see its ingredients here.',
  },

  bar: {
    toMake: (count: number) => `${count} ${count === 1 ? 'drink' : 'drinks'} to make`,
    nothing: 'Nothing to make',
    readyToServe: (count: number) => `${count} ready to serve`,
    emptyHint:
      'New orders show up here, with identical drinks grouped so you can make them in one go.',
    handOut: 'Ready to hand out',
    served: 'Served',
    servedLabel: (name: string) => `Mark the ready drinks for ${name} as served`,
    takeOrder: 'Take an order',
    ingredient: 'Ingredient',
    oneDrink: 'One drink',
    allDrinks: (count: number) => `All ${count}`,
    onlyOneReady: 'Only 1 ready',
    allReady: (count: number) => (count > 1 ? `All ${count} ready` : 'Ready'),
  },

  waiter: {
    newOrder: 'New order',
    openOrders: 'Open orders',
    guest: 'Guest or table',
    guestPlaceholder: 'Optional, e.g. Anna or Sofa',
    add: (name: string, inOrder: number) =>
      `Add ${name}${inOrder ? `, ${inOrder} in this order` : ''}`,
    noMatch: 'No drinks match. Clear the search or pick another filter.',
    notePlaceholder: 'Note, e.g. less sugar',
    noteFor: (name: string) => `Note for ${name}`,
    hideDetails: 'Hide details',
    editDetails: 'Edit or add note',
    send: (count: number) => `Send ${count} ${count === 1 ? 'drink' : 'drinks'} to bar`,
    ready: 'Ready',
    served: 'Served',
    atTheBar: 'At the bar',
    remake: 'Remake',
    remakeLabel: (what: string) => `Send ${what} back to the bar`,
    cancelLabel: (what: string) => `Cancel ${what}`,
    markServed: (count: number) => `Mark ${count} ${count === 1 ? 'drink' : 'drinks'} as served`,
    empty: 'No open orders.',
    emptyHint: 'Pick drinks and send them to the bar. They stay here until you serve them.',
    clearServed: 'Clear served orders',
  },
};

export type Texts = typeof EN;

const DE: Texts = {
  appTitle: 'Cocktail-Bibliothek',
  languageLabel: 'Sprache',
  undo: 'Rückgängig',
  drinks: (count) => `${count} ${count === 1 ? 'Drink' : 'Drinks'}`,
  unknownDrink: 'Unbekannter Drink',
  order: 'Bestellung',

  nav: {
    main: 'Hauptmenü',
    menu: 'Karte',
    orders: 'Bestellungen',
    bar: 'Bar',
    shopping: 'Einkauf',
    readyToServe: 'servierbereit',
    toMake: 'zu mixen',
  },

  filter: {
    placeholder: 'Name, Zutat oder Geschmack',
    label: 'Drinks nach Name, Zutat oder Geschmack suchen',
    options: {
      All: 'Alle',
      'Alcohol-free': 'Alkoholfrei',
      Rum: 'Rum',
      Vodka: 'Wodka',
      Gin: 'Gin',
      Tequila: 'Tequila',
      Whiskey: 'Whiskey',
    },
  },

  pantry: {
    onlyMakeable: (count) => `Nur was ich mixen kann (${count})`,
    open: 'Meine Zutaten',
    title: 'Was ist zu Hause?',
    hint: 'Hake ab, was du hast. Drinks, die mit einem Ersatz funktionieren, bleiben auf der Karte.',
    groups: {
      alcohol: 'Spirituosen, Liköre und Wein',
      juice: 'Obst und Saft',
      mixer: 'Sprudelndes',
      sweet: 'Zucker und Sirup',
      fresh: 'Frisches und Sonstiges',
    },
    haveAll: 'Alles da',
    haveNone: 'Nichts da',
    show: (count) => `${count} ${count === 1 ? 'möglichen Drink' : 'mögliche Drinks'} anzeigen`,
    close: 'Schließen',
    missing: (names) => `Fehlt: ${names}`,
    notAtHome: 'Nicht zu Hause',
    insteadOf: (name) => `Statt ${name}`,
    swap: 'Tauschen',
    swapLabel: (name) => `${name} tauschen`,
    swapHint: 'Deine Wahl wird gemerkt und gilt als vorhanden.',
    other: 'Etwas anderes …',
  },

  guestName: {
    add: 'Name hinzufügen',
    change: 'Ändern',
    placeholder: 'Für wen?',
    label: (name) => `Name für diese Bestellung, jetzt ${name}`,
  },

  stepper: {
    less: (name) => `${name}: einer weniger`,
    more: (name) => `${name}: einer mehr`,
  },

  time: {
    justNow: 'Gerade eben',
    minutes: (minutes) => `${minutes} Min.`,
    hours: (hours, minutes) => `${hours} Std. ${minutes} Min.`,
  },

  change: {
    waiting: (what) => `${what} wieder in der Warteschlange`,
    ready: (what) => `${what} fertig`,
    served: (what) => `${what} serviert`,
    cancelled: (what) => `${what} storniert`,
    servedCleared: 'Servierte Bestellungen gelöscht',
  },

  browse: {
    title: 'Cocktails',
    noMatch: 'Keine Drinks passen zu dieser Suche.',
    noMatchHint: 'Versuch es mit einer Zutat, zum Beispiel Limette oder Rum.',
    showAll: 'Alle Drinks anzeigen',
  },

  recipe: {
    back: 'Alle Cocktails',
    glass: 'Glas',
    garnish: 'Garnitur',
    strength: 'Stärke',
    strengths: ['Leicht', 'Mittel', 'Stark'],
    alcoholFree: 'Alkoholfrei',
    difficulty: 'Schwierigkeit',
    difficulties: { easy: 'Einfach', medium: 'Mittel', hard: 'Schwer' },
    ingredients: 'Zutaten',
    alternatives: 'Alternativen',
    alternativesPerDrink: 'Alternativen (Mengen pro Drink)',
    method: 'Zubereitung',
    addToOrder: 'Zur Bestellung hinzufügen',
    finishOrder: 'Bestellung abschließen',
    missing: 'Kein Rezept gefunden',
    missingHint: 'Der Link ist vielleicht veraltet, oder der Drink wurde entfernt.',
    seeAll: 'Alle Cocktails ansehen',
  },

  shopping: {
    title: 'Einkaufsliste',
    intro:
      'Gib an, wie viele Drinks du jeweils mixen willst. Die Liste rechnet aus, was du brauchst.',
    drinks: 'Drinks',
    toBuy: 'Einzukaufen',
    forDrinks: (count) => `Für ${count} ${count === 1 ? 'Drink' : 'Drinks'}`,
    copy: 'Liste kopieren',
    copied: 'Liste kopiert',
    copyFailed:
      'Der Browser hat das Kopieren blockiert. Markiere die Liste und kopiere sie von Hand.',
    clear: 'Neu beginnen',
    empty: 'Noch nichts auf der Liste',
    emptyHint: 'Füge einen Drink hinzu, um hier die Zutaten zu sehen.',
  },

  bar: {
    toMake: (count) => `${count} ${count === 1 ? 'Drink' : 'Drinks'} zu mixen`,
    nothing: 'Nichts zu mixen',
    readyToServe: (count) => `${count} servierbereit`,
    emptyHint:
      'Neue Bestellungen erscheinen hier. Gleiche Drinks werden gruppiert, damit du sie in einem Rutsch mixen kannst.',
    handOut: 'Fertig zum Verteilen',
    served: 'Serviert',
    servedLabel: (name) => `Fertige Drinks für ${name} als serviert markieren`,
    takeOrder: 'Bestellung aufnehmen',
    ingredient: 'Zutat',
    oneDrink: 'Ein Drink',
    allDrinks: (count) => `Alle ${count}`,
    onlyOneReady: 'Nur 1 fertig',
    allReady: (count) => (count > 1 ? `Alle ${count} fertig` : 'Fertig'),
  },

  waiter: {
    newOrder: 'Neue Bestellung',
    openOrders: 'Offene Bestellungen',
    guest: 'Gast oder Tisch',
    guestPlaceholder: 'Optional, z. B. Anna oder Sofa',
    add: (name, inOrder) =>
      `${name} hinzufügen${inOrder ? `, ${inOrder} in dieser Bestellung` : ''}`,
    noMatch: 'Keine passenden Drinks. Lösche die Suche oder wähle einen anderen Filter.',
    notePlaceholder: 'Notiz, z. B. weniger Zucker',
    noteFor: (name) => `Notiz für ${name}`,
    hideDetails: 'Details ausblenden',
    editDetails: 'Ändern oder Notiz',
    send: (count) => `${count} ${count === 1 ? 'Drink' : 'Drinks'} an die Bar`,
    ready: 'Fertig',
    served: 'Serviert',
    atTheBar: 'An der Bar',
    remake: 'Neu mixen',
    remakeLabel: (what) => `${what} zurück an die Bar schicken`,
    cancelLabel: (what) => `${what} stornieren`,
    markServed: (count) => `${count} ${count === 1 ? 'Drink' : 'Drinks'} als serviert markieren`,
    empty: 'Keine offenen Bestellungen.',
    emptyHint:
      'Wähle Drinks aus und schicke sie an die Bar. Sie bleiben hier, bis du sie servierst.',
    clearServed: 'Servierte Bestellungen löschen',
  },
};

export const TEXTS: Record<Language, Texts> = { en: EN, de: DE };
