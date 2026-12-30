import { Language } from '../i18n/language';
import { Ingredient } from '../models/cocktail';

const UNITS: Record<Language, Record<string, [one: string, many: string]>> = {
  en: {
    leaves: ['leaf', 'leaves'],
    slice: ['slice', 'slices'],
    wedge: ['wedge', 'wedges'],
    dash: ['dash', 'dashes'],
    whole: ['', ''],
  },
  de: {
    leaves: ['Blatt', 'Blätter'],
    slice: ['Scheibe', 'Scheiben'],
    wedge: ['Spalte', 'Spalten'],
    dash: ['Spritzer', 'Spritzer'],
    tbsp: ['EL', 'EL'],
    whole: ['', ''],
  },
};

const round = (value: number) => Number(value.toFixed(2));

/** "4.5 cl", "1.2 l", "8 leaves", "½"; in German "4,5 cl", "8 Blätter" */
export function formatAmount(
  { amount, unit }: Ingredient,
  times = 1,
  language: Language = 'en',
): string {
  const decimal = (value: number) =>
    language === 'de' ? `${value}`.replace('.', ',') : `${value}`;
  const total = round(amount * times);
  if (unit === 'cl' && total >= 100) return `${decimal(round(total / 100))} l`;

  const whole = Math.floor(total);
  const number = total - whole === 0.5 && unit !== 'cl' ? `${whole || ''}½` : decimal(total);
  const label = UNITS[language][unit]?.[total > 1 ? 1 : 0] ?? unit;
  return label ? `${number} ${label}` : number;
}
