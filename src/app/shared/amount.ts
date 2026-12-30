import { Ingredient } from '../models/cocktail';

const PLURALS: Record<string, [one: string, many: string]> = {
  leaves: ['leaf', 'leaves'],
  slice: ['slice', 'slices'],
  wedge: ['wedge', 'wedges'],
  dash: ['dash', 'dashes'],
  whole: ['', ''],
};

const round = (value: number) => Number(value.toFixed(2));

/** "4.5 cl", "1.2 l", "8 leaves", "½" */
export function formatAmount({ amount, unit }: Ingredient, times = 1): string {
  const total = round(amount * times);
  if (unit === 'cl' && total >= 100) return `${round(total / 100)} l`;

  const whole = Math.floor(total);
  const number = total - whole === 0.5 && unit !== 'cl' ? `${whole || ''}½` : `${total}`;
  const label = PLURALS[unit]?.[total > 1 ? 1 : 0] ?? unit;
  return label ? `${number} ${label}` : number;
}
