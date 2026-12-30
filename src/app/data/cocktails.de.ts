import { RecipeText } from '../models/cocktail';

/** German recipe texts by cocktail id. Steps and alternatives follow the order in cocktails.ts. */
export const COCKTAILS_DE: Record<string, RecipeText> = {
  // Mojito
  '1': {
    description: 'Ein erfrischender Highball aus Kuba.',
    tastingNotes: 'Minzig, zitrusfrisch, leicht süß, sehr erfrischend.',
    instructions: [
      'Minzblätter und Zucker mit dem Limettensaft leicht zerstoßen.',
      'Rum hinzugeben und mit Sodawasser auffüllen.',
      'Mit einem Minzzweig garnieren.',
    ],
  },
  // Cosmopolitan
  '3': {
    description: 'Berühmt geworden durch „Sex and the City“.',
    tastingNotes: 'Zitrusfrisch, herb, leicht süß mit klarem Abgang.',
    instructions: [
      'Alle Zutaten mit Eis shaken.',
      'In ein gekühltes Cocktailglas abseihen.',
      'Mit einer Zitronenzeste garnieren.',
    ],
  },
  // Margarita
  '4': {
    description: 'Der klassische Tequila Sour.',
    tastingNotes: 'Frisch, säuerlich, salzig und erfrischend.',
    instructions: [
      'Den Glasrand mit Limette einreiben und in Salz tauchen.',
      'Alle Zutaten mit Eis shaken.',
      'In das Glas abseihen.',
    ],
  },
  // Negroni
  '6': {
    description: 'Ein italienischer Kultcocktail.',
    tastingNotes: 'Bitter, kräuterig, komplex und perfekt ausgewogen.',
    instructions: ['Im Glas auf Eis verrühren.', 'Mit einer Orangenschale garnieren.'],
  },
  // Mai Tai
  '8': {
    description: 'Ein tropischer Rumklassiker mit Zitrus- und Mandelnoten.',
    tastingNotes: 'Tropisch, nussig, zitrusfrisch, vollmundig.',
    instructions: [
      'Alle Zutaten in einen Shaker geben.',
      '10 Sekunden shaken.',
      'Ein Glas zu 2/3 mit Crushed Ice füllen.',
      'Den Inhalt des Shakers über das Eis gießen.',
    ],
  },
  // Hurricane
  '9': {
    description: 'Ein fruchtiger Rumcocktail aus New Orleans.',
    tastingNotes: 'Fruchtig, süß, tropisch, lebhaft.',
    instructions: [
      'Alle Zutaten mit Eiswürfeln in einen Shaker geben.',
      '15 Sekunden shaken.',
      'Ein Glas zu 3/4 mit Crushed Ice füllen.',
      'Den Inhalt des Shakers in das Glas gießen.',
    ],
  },
  // Daiquiri
  '10': {
    description: 'Ein schlichter, eleganter Rum Sour.',
    tastingNotes: 'Klar, zitrusfrisch, leicht süß, elegant.',
    instructions: [
      'Alle Zutaten ohne Eis in einen Shaker geben.',
      '15 Sekunden shaken.',
      'In ein gekühltes Glas abseihen.',
      'Mit Limettenzeste garnieren.',
    ],
  },
  // Tequila Sunrise
  '11': {
    description: 'Ein geschichteter Tequila-Drink mit Sonnenaufgangseffekt.',
    tastingNotes: 'Süß, zitrusfrisch, sanft mit schönem Farbverlauf.',
    instructions: [
      'Ein Glas mit Eiswürfeln füllen.',
      'Tequila und Orangensaft hinzugeben und umrühren.',
      'Grenadine langsam eingießen und absinken lassen.',
      'Vorsichtig schwenken, damit der Sonnenaufgangseffekt entsteht.',
      'Mit einer Orangenscheibe garnieren.',
    ],
  },
  // Bay Breeze
  '12': {
    description: 'Ein erfrischender Wodka-Drink mit Cranberry und Ananas.',
    tastingNotes: 'Fruchtig, leicht, erfrischend mit tropischer Note.',
    instructions: [
      'Alle Zutaten außer der Limette in ein Glas mit Eis geben.',
      'Vorsichtig umrühren.',
      'Die Limettenspalte über dem Drink auspressen und als Garnitur verwenden.',
    ],
  },
  // Wet Martini
  '17': {
    description: 'Ein Martini mit einem großzügigen Anteil Wermut.',
    tastingNotes: 'Sanft, botanisch, elegant und etwas weicher.',
    instructions: [
      'Die Zutaten in ein Rührglas mit Eis geben.',
      'Rühren, bis alles gut gekühlt ist.',
      'In ein Cocktailglas abseihen.',
    ],
  },
  // Sex on the Beach
  '19': {
    description: 'Ein fruchtiger, farbenfroher Partyklassiker.',
    tastingNotes: 'Fruchtig, süß, tropisch und sanft.',
    instructions: [
      'Alle Zutaten außer dem Orangensaft mit Eis in einen Shaker geben.',
      'Shaken und in ein mit Eis gefülltes Glas abseihen.',
      'Mit Orangensaft auffüllen.',
    ],
  },
  // Caipirinha (Rum)
  '20': {
    description: 'Eine Variante des brasilianischen Klassikers mit Rum.',
    tastingNotes: 'Spritzig, süß, rustikal, erfrischend.',
    instructions: [
      'Die Limette vierteln und mit dem braunen Zucker zerstoßen.',
      'Das Glas mit Crushed Ice füllen.',
      'Rum hinzugeben und mindestens 10 Sekunden umrühren.',
    ],
  },
  // Espresso Martini
  '26': {
    description: 'Ein cremiger Wodka-Kaffee-Drink aus dem London der 1980er.',
    tastingNotes: 'Kräftiger Kaffee, leicht süß, samtig mit feinem Schaum.',
    instructions: [
      'Das Glas vorkühlen. Den Espresso zubereiten und kurz abkühlen lassen.',
      'Alle Zutaten in einen Shaker mit reichlich Eis geben.',
      '15 bis 20 Sekunden kräftig shaken, dabei entsteht der Schaum.',
      'Durch ein feines Sieb in das gekühlte Glas abseihen.',
      'Drei Kaffeebohnen auf den Schaum legen.',
    ],
    alternatives: [
      {
        ingredient: 'Coffee Liqueur',
        options: [
          'Kahlúa ist süß und vanillig, Tia Maria etwas leichter: beide in gleicher Menge.',
          'Mr Black ist herber und kräftiger im Kaffeegeschmack: 0,5 cl mehr Zuckersirup nehmen.',
          'Ganz ohne Likör: je 1 cl mehr Wodka, Espresso und Zuckersirup.',
        ],
      },
      {
        ingredient: 'Fresh Espresso',
        options: [
          'Lösliches Espressopulver: 1 gehäuften TL und 3 cl kaltes Wasser mit den anderen Zutaten in den Shaker geben. 10 bis 15 Sekunden ohne Eis shaken, bis sich das Pulver aufgelöst hat, dann Eis hinzugeben und wie gewohnt shaken.',
          'Cold-Brew-Konzentrat oder starker Kaffee aus der Herdkanne: gleiche Menge, etwas weniger Schaum.',
        ],
      },
      {
        ingredient: 'Sugar Syrup',
        options: [
          'Vanillesirup, Ahornsirup oder Agavendicksaft: gleiche Menge.',
          'Haushaltszucker: 2 TL im heißen Espresso auflösen.',
        ],
      },
    ],
  },
  // Shirley Temple
  '13': {
    description: 'Ein süßer, sprudelnder Mocktail-Klassiker.',
    tastingNotes: 'Süß, spritzig, mit Kirschnote und erfrischend.',
    instructions: [
      'Ein Glas mit Eis füllen.',
      'Grenadine und Limettensaft hinzugeben.',
      'Mit Ginger Ale auffüllen.',
      'Vorsichtig umrühren.',
    ],
  },
  // Nojito
  '21': {
    description: 'Eine alkoholfreie Variante des klassischen Mojito.',
    tastingNotes: 'Minzig, zitrusfrisch, klar, leicht süß.',
    instructions: [
      'Minze und eine halbe Limette im Glas zerstoßen.',
      'Braunen Zucker und Eis hinzugeben und umrühren.',
      'Mit Ginger Ale auffüllen.',
    ],
  },
  // Safe Sex on the Beach
  '22': {
    description: 'Eine fruchtige, alkoholfreie Version des Partyklassikers.',
    tastingNotes: 'Fruchtig, süß, tropisch und erfrischend.',
    instructions: [
      'Alle Zutaten mit Eis in einen Shaker geben.',
      'Kurz shaken.',
      'In ein gekühltes Glas abseihen.',
    ],
  },
  // Ipanema
  '23': {
    description: 'Ein tropischer Mocktail nach brasilianischer Art mit Limette und Maracuja.',
    tastingNotes: 'Spritzig, fruchtig, erfrischend mit tropischer Note.',
    instructions: [
      'Eine halbe Limette im Glas zerstoßen.',
      'Zucker hinzugeben und umrühren.',
      'Eis und Maracujasaft hinzugeben.',
      'Nochmals umrühren und mit Ginger Ale auffüllen.',
    ],
  },
  // Bora Bora
  '24': {
    description: 'Ein cremiger, tropischer Mocktail mit Kokos und Maracuja.',
    tastingNotes: 'Cremig, süß, tropisch und sanft.',
    instructions: [
      'Alle Zutaten außer der Grenadine mit Eis in einen Shaker geben.',
      'Shaken und in ein Glas mit frischem Eis abseihen.',
      'Einen Spritzer Grenadine hinzugeben und absinken lassen.',
    ],
  },
  // Virgin Tequila Sunrise
  '25': {
    description: 'Ein Mocktail mit geschichteten Fruchtsäften im Sunrise-Stil.',
    tastingNotes: 'Süß, zitrusfrisch, sanft mit schönem Farbverlauf.',
    instructions: [
      'Alle Säfte mit Eis in einen Shaker geben und shaken.',
      'In ein Glas mit Eis abseihen.',
      'Grenadine langsam eingießen, sodass sie auf den Boden sinkt.',
    ],
  },
  // Virgin Espresso Martini
  '27': {
    description: 'Der Espresso Martini ohne Alkohol, mit doppeltem Espresso.',
    tastingNotes: 'Intensiver Kaffee, angenehm süß, samtig mit feinem Schaum.',
    instructions: [
      'Das Glas vorkühlen. Den Espresso zubereiten und kurz abkühlen lassen.',
      'Espresso und Sirup in einen Shaker mit reichlich Eis geben.',
      '15 bis 20 Sekunden kräftig shaken, dabei entsteht der Schaum.',
      'Durch ein feines Sieb in das gekühlte Glas abseihen.',
      'Drei Kaffeebohnen auf den Schaum legen.',
    ],
    alternatives: [
      {
        ingredient: 'Coffee Syrup',
        options: [
          'Alkoholfreier Kaffeelikör, z. B. Lyre’s Coffee Originale: 3 cl. Manche enthalten Restalkohol, also aufs Etikett schauen.',
          'Vanille-, Karamell- oder einfacher Zuckersirup: gleiche Menge.',
        ],
      },
      {
        ingredient: 'Fresh Espresso',
        options: [
          'Lösliches Espressopulver: 2 gehäufte TL und 6 cl kaltes Wasser mit den anderen Zutaten in den Shaker geben. 10 bis 15 Sekunden ohne Eis shaken, bis sich das Pulver aufgelöst hat, dann Eis hinzugeben und wie gewohnt shaken.',
          'Cold-Brew-Konzentrat oder starker Kaffee aus der Herdkanne: gleiche Menge, etwas weniger Schaum.',
          'Entkoffeinierter Espresso, wenn es spät wird.',
        ],
      },
    ],
  },
};
