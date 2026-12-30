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

  guests: {
    who: 'Who is it for?',
    chooseToOrder: (drink: string) => `Choose your name to order 1 ${drink}.`,
    list: 'Guest list',
    request: 'Special request',
    requestPlaceholder: 'e.g. less sugar',
    optional: 'optional',
    noName: 'No name',
    someoneElse: 'Someone else',
    name: 'Name',
    useName: 'Use name',
    hasOrdered: (name: string) => `${name}, has ordered`,
    stillToOrder: (count: number) =>
      count ? `${count} still to order. A tick means ordered.` : 'Everyone has ordered.',
    sendsFirst: (guest: string, count: number) =>
      `${guest ? `The order for ${guest}` : 'The unfinished order'} (${count} ${count === 1 ? 'drink' : 'drinks'}) goes to the bar when you pick someone else.`,
    title: 'Who is here tonight?',
    hint: 'Tap a name to move it. Names are kept for next time, and new ones you type while taking an order are added.',
    addPlaceholder: 'Names, e.g. Anna, Tom',
    add: 'Add',
    here: (count: number) => `Here tonight (${count})`,
    away: 'Not here tonight',
    newEvening: 'Nobody here yet',
    remove: (name: string) => `Remove ${name} from the list`,
    done: 'Done',
    close: 'Close',
  },

  guestView: {
    enter: 'Guest view',
    leave: 'Leave guest view',
    leaveTitle: 'Leave guest view?',
    leaveHint: 'This brings back orders, bar and shopping. They are for whoever makes the drinks.',
    stay: 'Keep browsing',
    confirmLeave: 'Leave',
  },

  draftBar: {
    unsent: (guest: string, count: number) =>
      `${guest ? `${guest}: ` : ''}${count} ${count === 1 ? 'drink' : 'drinks'}, not sent yet`,
    finish: 'Finish the order',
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
    sent: (who: string, what: string) => `${who}: ${what} sent`,
    waiting: (what: string) => `${what} back in the queue`,
    ready: (what: string) => `${what} ready`,
    served: (what: string) => `${what} served`,
    cancelled: (what: string) => `${what} cancelled`,
    servedCleared: 'Served orders cleared',
  },

  browse: {
    title: 'Cocktails',
    sections: {
      fizzy: 'Fresh and fizzy',
      sour: 'Sour',
      fruity: 'Fruity and tropical',
      bitter: 'Bitter or strong',
      coffee: 'Coffee',
      'alcohol-free': 'Alcohol-free',
    },
    jumpTo: 'Go to section',
    shortSections: {
      fizzy: 'Fizzy',
      sour: 'Sour',
      fruity: 'Fruity',
      bitter: 'Bitter',
      coffee: 'Coffee',
      'alcohol-free': 'Alcohol-free',
    },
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
    orderNow: 'Order this drink',
    addFor: (guest: string) => `Add for ${guest}`,
    forGuest: (guest: string) => `For ${guest}`,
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

  prep: {
    title: 'What you need',
    summary: (glasses: number, ingredients: number) =>
      `${glasses} ${glasses === 1 ? 'glass' : 'glasses'}, ${ingredients} ${ingredients === 1 ? 'ingredient' : 'ingredients'}`,
    glasses: 'Glasses',
    garnishes: 'Garnishes',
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
    onlySome: 'Only some ready? Tap whose.',
    someReady: (done: number, count: number) => `${done} of ${count} ready`,
    allReady: (count: number) => (count > 1 ? `All ${count} ready` : 'Ready'),
  },

  waiter: {
    newOrder: 'New order',
    openOrders: 'Open orders',
    sameAgain: (drinks: string) => `Same again: ${drinks}`,
    goToBar: (count: number) => `Go to bar, ${count} to make`,
    add: (name: string, inOrder: number) =>
      `Add ${name}${inOrder ? `, ${inOrder} in this order` : ''}`,
    noMatch: 'No drinks match. Clear the search or pick another filter.',
    notePlaceholder: 'Note, e.g. less sugar',
    noteFor: (name: string) => `Note for ${name}`,
    splitLine: 'Different note for one',
    hideDetails: 'Hide details',
    editDetails: 'Edit or add note',
    send: (count: number, guest: string) =>
      `Send ${count} ${count === 1 ? 'drink' : 'drinks'} ${guest ? `for ${guest}` : 'to bar'}`,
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

  guests: {
    who: 'Für wen?',
    chooseToOrder: (drink) => `Wähle deinen Namen, um 1 ${drink} zu bestellen.`,
    list: 'Gästeliste',
    request: 'Sonderwunsch',
    requestPlaceholder: 'z. B. weniger Zucker',
    optional: 'optional',
    noName: 'Ohne Namen',
    someoneElse: 'Jemand anderes',
    name: 'Name',
    useName: 'Übernehmen',
    hasOrdered: (name) => `${name}, hat bestellt`,
    stillToOrder: (count) =>
      count ? `Es fehlen noch ${count}. Ein Haken heißt: hat bestellt.` : 'Alle haben bestellt.',
    sendsFirst: (guest, count) =>
      `${guest ? `Die Bestellung für ${guest}` : 'Die offene Bestellung'} (${count} ${count === 1 ? 'Drink' : 'Drinks'}) geht an die Bar, wenn du jemand anderen wählst.`,
    title: 'Wer ist heute da?',
    hint: 'Tippe auf einen Namen, um ihn zu verschieben. Namen bleiben fürs nächste Mal gespeichert; neue, die du beim Bestellen eingibst, kommen dazu.',
    addPlaceholder: 'Namen, z. B. Anna, Tom',
    add: 'Hinzufügen',
    here: (count) => `Heute da (${count})`,
    away: 'Heute nicht da',
    newEvening: 'Noch niemand da',
    remove: (name) => `${name} von der Liste löschen`,
    done: 'Fertig',
    close: 'Schließen',
  },

  guestView: {
    enter: 'Für Gäste',
    leave: 'Gästeansicht verlassen',
    leaveTitle: 'Gästeansicht verlassen?',
    leaveHint:
      'Dann erscheinen wieder Bestellungen, Bar und Einkauf. Sie sind für alle, die mixen.',
    stay: 'Weiter stöbern',
    confirmLeave: 'Verlassen',
  },

  draftBar: {
    unsent: (guest, count) =>
      `${guest ? `${guest}: ` : ''}${count} ${count === 1 ? 'Drink' : 'Drinks'}, noch nicht gesendet`,
    finish: 'Abschließen',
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
    sent: (who, what) => `${who}: ${what} gesendet`,
    waiting: (what) => `${what} wieder in der Warteschlange`,
    ready: (what) => `${what} fertig`,
    served: (what) => `${what} serviert`,
    cancelled: (what) => `${what} storniert`,
    servedCleared: 'Servierte Bestellungen gelöscht',
  },

  browse: {
    title: 'Cocktails',
    sections: {
      fizzy: 'Frisch und spritzig',
      sour: 'Sauer',
      fruity: 'Fruchtig und tropisch',
      bitter: 'Bitter oder stark',
      coffee: 'Kaffee',
      'alcohol-free': 'Alkoholfrei',
    },
    jumpTo: 'Zum Abschnitt',
    shortSections: {
      fizzy: 'Spritzig',
      sour: 'Sauer',
      fruity: 'Fruchtig',
      bitter: 'Bitter',
      coffee: 'Kaffee',
      'alcohol-free': 'Alkoholfrei',
    },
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
    orderNow: 'Diesen Drink bestellen',
    addFor: (guest) => `Für ${guest} hinzufügen`,
    forGuest: (guest) => `Für ${guest}`,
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

  prep: {
    title: 'Was du brauchst',
    summary: (glasses, ingredients) =>
      `${glasses} ${glasses === 1 ? 'Glas' : 'Gläser'}, ${ingredients} ${ingredients === 1 ? 'Zutat' : 'Zutaten'}`,
    glasses: 'Gläser',
    garnishes: 'Garnitur',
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
    onlySome: 'Nur einige fertig? Tippe die Namen an.',
    someReady: (done, count) => `${done} von ${count} fertig`,
    allReady: (count) => (count > 1 ? `Alle ${count} fertig` : 'Fertig'),
  },

  waiter: {
    newOrder: 'Neue Bestellung',
    openOrders: 'Offene Bestellungen',
    sameAgain: (drinks) => `Nochmal: ${drinks}`,
    goToBar: (count) => `Zur Bar, ${count} zu mixen`,
    add: (name, inOrder) =>
      `${name} hinzufügen${inOrder ? `, ${inOrder} in dieser Bestellung` : ''}`,
    noMatch: 'Keine passenden Drinks. Lösche die Suche oder wähle einen anderen Filter.',
    notePlaceholder: 'Notiz, z. B. weniger Zucker',
    noteFor: (name) => `Notiz für ${name}`,
    splitLine: 'Andere Notiz für einen',
    hideDetails: 'Details ausblenden',
    editDetails: 'Ändern oder Notiz',
    send: (count, guest) =>
      `${count} ${count === 1 ? 'Drink' : 'Drinks'} ${guest ? `für ${guest} senden` : 'an die Bar'}`,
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
