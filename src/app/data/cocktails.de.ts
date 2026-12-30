import { RecipeText } from '../models/cocktail';

/** German recipe texts by cocktail id. Steps and alternatives follow the order in cocktails.ts. */
export const COCKTAILS_DE: Record<string, RecipeText> = {
  // Mojito
  '1': {
    description: 'Ein erfrischender Highball aus Kuba.',
    tastingNotes: 'Minzig, zitrusfrisch, leicht süß, sehr erfrischend.',
    instructions: [
      'Minzblätter und {Sugar|Zucker} mit {Lime Juice|dem Limettensaft} leicht zerstoßen.',
      '{White Rum|Rum} hinzugeben und mit {Soda Water|Sodawasser} auffüllen.',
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
      '{Tequila|Tequila} und {Orange Juice|Orangensaft} hinzugeben und umrühren.',
      '{Grenadine|Grenadine} langsam eingießen und absinken lassen.',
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
      'Alle Zutaten außer {Orange Juice|dem Orangensaft} mit Eis in einen Shaker geben.',
      'Shaken und in ein mit Eis gefülltes Glas abseihen.',
      'Mit {Orange Juice|Orangensaft} auffüllen.',
    ],
  },
  // Caipirinha (Rum)
  '20': {
    description: 'Eine Variante des brasilianischen Klassikers mit Rum.',
    tastingNotes: 'Spritzig, süß, rustikal, erfrischend.',
    instructions: [
      'Die Limette vierteln und mit {Brown Sugar|dem braunen Zucker} zerstoßen.',
      'Das Glas mit Crushed Ice füllen.',
      '{White Rum|Rum} hinzugeben und mindestens 10 Sekunden umrühren.',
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
      '{Grenadine|Grenadine} und {Lime Juice|Limettensaft} hinzugeben.',
      'Mit {Ginger Ale|Ginger Ale} auffüllen.',
      'Vorsichtig umrühren.',
    ],
  },
  // Nojito
  '21': {
    description: 'Eine alkoholfreie Variante des klassischen Mojito.',
    tastingNotes: 'Minzig, zitrusfrisch, klar, leicht süß.',
    instructions: [
      'Minze und eine halbe Limette im Glas zerstoßen.',
      '{Brown Sugar|Braunen Zucker} und Eis hinzugeben und umrühren.',
      'Mit {Ginger Ale|Ginger Ale} auffüllen.',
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
      '{Brown Sugar|Zucker} hinzugeben und umrühren.',
      'Eis und {Passion Fruit Juice|Maracujasaft} hinzugeben.',
      'Nochmals umrühren und mit {Ginger Ale|Ginger Ale} auffüllen.',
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
      '{Grenadine|Grenadine} langsam eingießen, sodass sie auf den Boden sinkt.',
    ],
  },
  // Virgin Espresso Martini
  '27': {
    description: 'Der Espresso Martini ohne Alkohol, mit doppeltem Espresso.',
    tastingNotes: 'Intensiver Kaffee, angenehm süß, samtig mit feinem Schaum.',
    instructions: [
      'Das Glas vorkühlen. Den Espresso zubereiten und kurz abkühlen lassen.',
      '{Fresh Espresso|Espresso} und {Coffee Syrup|Sirup} in einen Shaker mit reichlich Eis geben.',
      '15 bis 20 Sekunden kräftig shaken, dabei entsteht der Schaum.',
      'Durch ein feines Sieb in das gekühlte Glas abseihen.',
      'Drei Kaffeebohnen auf den Schaum legen.',
    ],
    alternatives: [
      {
        ingredient: 'Coffee Syrup',
        options: [
          'Alkoholfreier Kaffeelikör, z. B. Lyre’s Coffee Originale: 3 cl. Manche enthalten Restalkohol, also aufs Etikett schauen.',
          'Selbstgemachter Vanillesirup: 100 g Zucker und 2 Päckchen Vanillezucker in 100 ml heißem Wasser auflösen. Gleiche Menge; hält im Kühlschrank etwa 2 Wochen.',
          'Selbstgemachter Kaffeesirup: 100 g braunen Zucker und 1 Päckchen Vanillezucker in 100 ml heißem, starkem Kaffee auflösen. Gleiche Menge; hält im Kühlschrank etwa 2 Wochen.',
          'Ahornsirup: 1,5 cl, mit leichter Karamellnote.',
          'Agaven-, Karamell- oder einfacher Zuckersirup: gleiche Menge. Ein paar Tropfen Vanilleextrakt helfen.',
          'Ohne Sirup: 2 TL braunen Zucker und ein halbes Päckchen Vanillezucker im heißen Espresso auflösen.',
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
  // Piña Colada
  '28': {
    description: 'Der cremige Rumklassiker aus Puerto Rico.',
    tastingNotes: 'Cremig, süß, tropisch mit reifer Ananas.',
    instructions: ['Alle Zutaten kräftig mit Eis shaken.', 'In ein Glas mit Crushed Ice abseihen.'],
  },
  // Jungle Bird
  '29': {
    description: 'Ein bittersüßer Tiki-Drink aus dem Kuala Lumpur der 1970er.',
    tastingNotes: 'Fruchtig, bittersüß, vollmundig und tropisch.',
    instructions: ['Alle Zutaten mit Eis shaken.', 'In ein mit Eis gefülltes Glas abseihen.'],
  },
  // Southside
  '30': {
    description: 'Ein Gin Sour mit frischer Minze.',
    tastingNotes: 'Minzig, frisch, klar und leicht süß.',
    instructions: [
      'Alle Zutaten samt Minze mit Eis shaken.',
      'Durch ein feines Sieb in ein gekühltes Glas abseihen.',
    ],
  },
  // Tom Collins
  '31': {
    description: 'Eine lange, sprudelnde Gin-Limonade.',
    tastingNotes: 'Zitronig, spritzig, leicht und erfrischend.',
    instructions: [
      'Ein Glas mit Eis füllen.',
      '{Gin|Gin}, {Lemon Juice|Zitronensaft} und {Sugar Syrup|Sirup} hinzugeben und umrühren.',
      'Mit {Soda Water|Sodawasser} auffüllen.',
    ],
  },
  // White Lady
  '32': {
    description: 'Ein eleganter Gin Sour mit Orangenlikör.',
    tastingNotes: 'Klar, zitrusfrisch, trocken und elegant.',
    instructions: [
      'Für feinen Schaum zuerst alle Zutaten mit einem Eiweiß ohne Eis shaken (optional).',
      'Alle Zutaten mit Eis shaken.',
      'In ein gekühltes Glas abseihen.',
    ],
  },
  // Tommy's Margarita
  '33': {
    description: 'Eine Margarita mit Agavendicksaft statt Orangenlikör.',
    tastingNotes: 'Frisch, säuerlich, sanft mit klarer Agavennote.',
    instructions: ['Alle Zutaten mit Eis shaken.', 'In ein mit Eis gefülltes Glas abseihen.'],
  },
  // Americano
  '34': {
    description: 'Der leichtere, spritzige Vorläufer des Negroni.',
    tastingNotes: 'Bittersüß, kräuterig, leicht und spritzig.',
    instructions: [
      'Ein Glas mit Eis füllen.',
      '{Campari|Campari} und {Sweet Vermouth|Wermut} hinzugeben.',
      'Mit {Soda Water|Sodawasser} auffüllen und vorsichtig umrühren.',
    ],
  },
  // Garibaldi
  '35': {
    description: 'Campari und Orangensaft, am besten mit schaumig geschlagenem Saft.',
    tastingNotes: 'Saftig, bittersüß und erfrischend.',
    instructions: [
      '{Orange Juice|Den Orangensaft} schaumig shaken oder mixen.',
      '{Campari|Campari} auf Eis gießen, dann {Orange Juice|den Saft} hinzugeben.',
      'Vorsichtig umrühren.',
    ],
  },
  // Black Russian
  '36': {
    description: 'Nur Wodka und Kaffeelikör auf Eis.',
    tastingNotes: 'Stark, dunkel, leicht süßer Kaffee.',
    instructions: ['Ein Glas mit Eis füllen.', 'Beide Zutaten hinzugeben und umrühren.'],
  },
  // Kamikaze
  '37': {
    description: 'Wodka, Orangenlikör und Limette zu gleichen Teilen.',
    tastingNotes: 'Herb, zitrusfrisch, klar.',
    instructions: ['Alle Zutaten mit Eis shaken.', 'In ein gekühltes Glas abseihen.'],
  },
  // Whiskey Sour
  '38': {
    description: 'Der bekannteste Sour, mit Bourbon gemixt.',
    tastingNotes: 'Säuerlich, leicht süß mit Vanille und Eiche.',
    instructions: [
      'Für feinen Schaum zuerst alle Zutaten mit einem Eiweiß ohne Eis shaken (optional).',
      'Alle Zutaten mit Eis shaken.',
      'In ein mit Eis gefülltes Glas abseihen.',
    ],
  },
  // Boulevardier
  '39': {
    description: 'Ein Negroni mit Bourbon statt Gin.',
    tastingNotes: 'Warm, bittersüß, vollmundig und würzig.',
    instructions: [
      'Alle Zutaten mit Eis rühren, bis sie gut gekühlt sind.',
      'In ein mit Eis gefülltes Glas abseihen.',
    ],
  },
  // Mint Julep
  '40': {
    description: 'Der Bourbon-Minz-Drink des Kentucky Derby.',
    tastingNotes: 'Stark, minzig, kühl und leicht süß.',
    instructions: [
      'Minze und {Sugar Syrup|Sirup} im Glas leicht zerstoßen.',
      'Das Glas mit Crushed Ice füllen.',
      '{Bourbon|Bourbon} hinzugeben und rühren, bis das Glas beschlägt.',
    ],
  },
  // Gold Rush
  '41': {
    description: 'Ein Whiskey Sour, mit Honig gesüßt.',
    tastingNotes: 'Honigsüß, säuerlich, warm und sanft.',
    instructions: [
      '{Honey|Honig} und {Lemon Juice|Zitronensaft} im Shaker verrühren, bis sich {Honey|der Honig} aufgelöst hat.',
      '{Bourbon|Bourbon} und Eis hinzugeben und shaken.',
      'In ein mit Eis gefülltes Glas abseihen.',
    ],
  },
  // Negroni Sbagliato
  '42': {
    description: 'Der „falsche“ Negroni, mit Prosecco statt Gin.',
    tastingNotes: 'Bittersüß, kräuterig, lebhaft und leicht.',
    instructions: [
      'Ein Glas mit Eis füllen.',
      '{Campari|Campari} und {Sweet Vermouth|Wermut} hinzugeben und umrühren.',
      'Mit {Prosecco|Prosecco} auffüllen.',
    ],
  },
  // French 75
  '43': {
    description: 'Gin und Zitrone, mit Schaumwein aufgefüllt.',
    tastingNotes: 'Prickelnd, zitronig, trocken und festlich.',
    instructions: [
      '{Gin|Gin}, {Lemon Juice|Zitronensaft} und {Sugar Syrup|Sirup} mit Eis shaken.',
      'In ein gekühltes Glas abseihen.',
      'Mit {Prosecco|Prosecco} auffüllen.',
    ],
  },
  // Bellini
  '44': {
    description: 'Pfirsich und Prosecco aus Venedig, hier mit Pfirsichsaft.',
    tastingNotes: 'Pfirsichfruchtig, prickelnd, sanft und leicht.',
    instructions: [
      '{Peach Juice|Den kalten Pfirsichsaft} in ein gekühltes Glas gießen.',
      'Langsam mit kaltem {Prosecco|Prosecco} auffüllen.',
      'Vorsichtig umrühren.',
    ],
  },
  // Moscow Mule
  '45': {
    description: 'Wodka, Limette und würziges Ginger Beer.',
    tastingNotes: 'Scharf, spritzig, limettig und erfrischend.',
    instructions: [
      'Ein Glas mit Eis füllen.',
      '{Vodka|Wodka} und {Lime Juice|Limettensaft} hinzugeben.',
      'Mit {Ginger Beer|Ginger Beer} auffüllen und vorsichtig umrühren.',
    ],
  },
  // Dark 'n' Stormy
  '46': {
    description: 'Brauner Rum auf Ginger Beer, von den Bermudas.',
    tastingNotes: 'Scharf, vollmundig, spritzig mit Melasse.',
    instructions: [
      'Ein Glas mit Eis füllen.',
      '{Lime Juice|Limettensaft} und {Ginger Beer|Ginger Beer} hinzugeben.',
      '{Dark Rum|Den Rum} langsam darübergießen, sodass er oben schwimmt.',
    ],
  },
  // Gin & Tonic
  '47': {
    description: 'Der einfachste Gin-Highball.',
    tastingNotes: 'Botanisch, bitter, klar und spritzig.',
    instructions: [
      'Ein Glas mit Eis füllen.',
      '{Gin|Gin} hinzugeben.',
      'Mit {Tonic Water|Tonic Water} auffüllen und vorsichtig umrühren.',
    ],
  },
  // Cuba Libre
  '48': {
    description: 'Rum und Cola mit dem nötigen Spritzer Limette.',
    tastingNotes: 'Süß, spritzig, limettig und unkompliziert.',
    instructions: [
      'Ein Glas mit Eis füllen.',
      '{White Rum|Rum} und {Lime Juice|Limettensaft} hinzugeben.',
      'Mit {Cola|Cola} auffüllen und vorsichtig umrühren.',
    ],
  },
  // Long Island Iced Tea
  '49': {
    description: 'Fünf Spirituosen, die zusammen wie Eistee aussehen.',
    tastingNotes: 'Stark, zitrusfrisch, süß mit Cola im Abgang.',
    instructions: [
      'Alle Zutaten außer {Cola|der Cola} mit Eis shaken.',
      'In ein mit Eis gefülltes Glas abseihen.',
      'Mit {Cola|Cola} auffüllen und vorsichtig umrühren.',
    ],
  },
  // White Russian
  '50': {
    description: 'Ein Black Russian mit einer Schicht Sahne.',
    tastingNotes: 'Cremig, süß, sanfter Kaffee.',
    instructions: [
      'Ein Glas mit Eis füllen.',
      '{Vodka|Wodka} und {Coffee Liqueur|Kaffeelikör} hinzugeben und umrühren.',
      '{Cream|Die Sahne} langsam über einen Löffelrücken gießen, sodass sie oben schwimmt.',
    ],
  },
  // Paloma
  '51': {
    description: 'Mexikos liebster Tequila-Highball.',
    tastingNotes: 'Säuerlich, salzig, spritzig mit herber Grapefruit.',
    instructions: [
      'Den Glasrand mit Limette einreiben und in Salz tauchen.',
      'Das Glas mit Eis füllen, dann {Tequila|Tequila} und {Lime Juice|Limettensaft} hinzugeben.',
      'Mit {Grapefruit Soda|Grapefruitlimonade} auffüllen und vorsichtig umrühren.',
    ],
  },
  // Sea Breeze
  '52': {
    description: 'Ein herber Wodka-Drink mit Cranberry und Grapefruit.',
    tastingNotes: 'Herb, fruchtig, trocken und erfrischend.',
    instructions: ['Ein Glas mit Eis füllen.', 'Alle Zutaten hinzugeben.', 'Vorsichtig umrühren.'],
  },
  // Virgin Colada
  '53': {
    description: 'Die Piña Colada ohne Rum.',
    tastingNotes: 'Cremig, süß, tropisch mit einem Hauch Limette.',
    instructions: ['Alle Zutaten kräftig mit Eis shaken.', 'In ein Glas mit Crushed Ice abseihen.'],
  },
  // Cinderella
  '54': {
    description: 'Ein sprudelnder Früchtepunsch im Glas.',
    tastingNotes: 'Fruchtig, süß, spritzig mit säuerlicher Note.',
    instructions: [
      'Alle Zutaten außer {Ginger Ale|dem Ginger Ale} mit Eis shaken.',
      'In ein mit Eis gefülltes Glas abseihen.',
      'Mit {Ginger Ale|Ginger Ale} auffüllen.',
    ],
  },
  // Mint Lemonade
  '55': {
    description: 'Sprudelnde, hausgemachte Limonade mit Minze.',
    tastingNotes: 'Zitronig, minzig, spritzig und kühlend.',
    instructions: [
      'Minze und {Sugar Syrup|Sirup} im Glas leicht zerstoßen.',
      '{Lemon Juice|Zitronensaft} und Eis hinzugeben und umrühren.',
      'Mit {Soda Water|Sodawasser} auffüllen.',
    ],
  },
  // Bumble Coffee
  '56': {
    description: 'Eisgekühlter Orangensaft mit einer Schicht Espresso.',
    tastingNotes: 'Saftig, süß, mit kräftigem Kaffee obenauf.',
    instructions: [
      '{Sugar Syrup|Sirup} und {Orange Juice|Orangensaft} in einem Glas mit reichlich Eis verrühren.',
      '{Fresh Espresso|Den Espresso} langsam über das Eis gießen, sodass er oben schwimmt.',
    ],
  },
  // Passion Fruit Cooler
  '57': {
    description: 'Maracuja, Limette und Minze, mit Soda verlängert.',
    tastingNotes: 'Tropisch, säuerlich, minzig und leicht.',
    instructions: [
      'Minze und {Lime Juice|Limettensaft} im Glas leicht zerstoßen.',
      'Eis und {Passion Fruit Juice|Maracujasaft} hinzugeben und umrühren.',
      'Mit {Soda Water|Sodawasser} auffüllen.',
    ],
  },
  // Almond Citrus Fizz
  '58': {
    description: 'Ein sprudelnder Zitronendrink mit Mandelsirup.',
    tastingNotes: 'Nussig, zitronig, spritzig und leicht süß.',
    instructions: [
      '{Orgeat (Almond Syrup)|Orgeat} und {Lemon Juice|Zitronensaft} mit Eis shaken.',
      'In ein mit Eis gefülltes Glas abseihen.',
      'Mit {Soda Water|Sodawasser} auffüllen.',
    ],
  },
  // Virgin Mule
  '59': {
    description: 'Der Moscow Mule ohne Wodka.',
    tastingNotes: 'Scharf, limettig, spritzig und erfrischend.',
    instructions: [
      'Ein Glas mit Eis füllen.',
      '{Lime Juice|Limettensaft} und {Sugar Syrup|Sirup} hinzugeben und umrühren.',
      'Mit {Ginger Beer|Ginger Beer} auffüllen.',
    ],
  },
  // Espresso Tonic
  '60': {
    description: 'Espresso auf eiskaltem Tonic Water.',
    tastingNotes: 'Bitter, spritzig, klar mit kräftigem Kaffee.',
    instructions: [
      'Ein Glas mit Eis und {Tonic Water|Tonic Water} füllen.',
      '{Fresh Espresso|Den Espresso} langsam darübergießen; er schäumt auf.',
    ],
  },
};
