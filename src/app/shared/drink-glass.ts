import { Component, computed, input, ChangeDetectionStrategy } from '@angular/core';
import { ingredientColor } from '../data/ingredient-colors';
import { Cocktail } from '../models/cocktail';

interface GlassShape {
  /** Closed outline of the part that holds the drink. */
  bowl: string;
  /** Stem, foot or handle. */
  extra?: string;
  /** Where the liquid starts and ends. */
  top: number;
  bottom: number;
  /** Rim ends, for garnish and salt. */
  rim: [x1: number, x2: number, y: number];
}

const SHAPES: Record<string, GlassShape> = {
  highball: {
    bowl: 'M30 20H70L67 116H33Z',
    top: 30,
    bottom: 113,
    rim: [30, 70, 20],
  },
  rocks: {
    bowl: 'M21 60H79L74 116H26Z',
    top: 69,
    bottom: 111,
    rim: [21, 79, 60],
  },
  martini: {
    bowl: 'M12 30H88L50 76Z',
    extra: 'M50 76V116M30 116H70',
    top: 36,
    bottom: 76,
    rim: [12, 88, 30],
  },
  coupe: {
    bowl: 'M14 36H86C86 60 70 72 50 72S14 60 14 36Z',
    extra: 'M50 72V116M31 116H69',
    top: 42,
    bottom: 72,
    rim: [14, 86, 36],
  },
  flute: {
    bowl: 'M37 14H63C64 40 63 80 50 80S36 40 37 14Z',
    extra: 'M50 80V116M34 116H66',
    top: 24,
    bottom: 80,
    rim: [37, 63, 14],
  },
  hurricane: {
    bowl: 'M29 18H71C71 42 60 46 62 60C65 74 70 100 50 104C30 100 35 74 38 60C40 46 29 42 29 18Z',
    extra: 'M50 104V116M34 116H66',
    top: 28,
    bottom: 104,
    rim: [29, 71, 18],
  },
  tiki: {
    bowl: 'M28 28H72C76 56 76 90 71 116H29C24 90 24 56 28 28Z',
    extra: 'M36 62L46 66M64 62L54 66M37 84C44 92 56 92 63 84M41 100H59',
    top: 38,
    bottom: 116,
    rim: [28, 72, 28],
  },
};

function shapeFor(glassType: string): GlassShape {
  const name = glassType.toLowerCase();
  const key = Object.keys(SHAPES).find((shape) => name.includes(shape));
  return SHAPES[key ?? 'highball'];
}

type Garnish = 'mint' | 'cherry' | 'salt' | 'twist' | 'wheel' | 'beans';

function garnishFor(text: string): { kind: Garnish; color: string } | null {
  const garnish = text.toLowerCase();
  const color = garnish.includes('orange')
    ? '#ff9b21'
    : garnish.includes('lime')
      ? '#8fbf3a'
      : '#fdd23f';
  if (garnish.includes('mint')) return { kind: 'mint', color: '#2f9e5b' };
  if (garnish.includes('cherry')) return { kind: 'cherry', color: '#a90c2b' };
  if (garnish.includes('coffee bean')) return { kind: 'beans', color: '#2e170c' };
  if (garnish.includes('salt')) return { kind: 'salt', color: '#ffffff' };
  if (/twist|peel|zest/.test(garnish)) return { kind: 'twist', color };
  if (/slice|wedge|wheel/.test(garnish)) return { kind: 'wheel', color };
  return null;
}

let nextId = 0;

/**
 * Draws a cocktail from its recipe: the right glass, one layer per liquid sized by its share of
 * the drink, and the garnish.
 */
@Component({
  selector: 'app-drink-glass',
  host: { class: 'block', 'aria-hidden': 'true' },
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <svg viewBox="0 0 100 120" class="block h-full w-full overflow-visible">
      <clipPath [attr.id]="clipId">
        <path [attr.d]="shape().bowl" />
      </clipPath>
      <path [attr.d]="shape().bowl" class="fill-white/40" />
      <g [attr.clip-path]="'url(#' + clipId + ')'">
        @for (layer of layers(); track $index) {
          <rect
            x="0"
            width="100"
            [attr.y]="layer.y"
            [attr.height]="layer.height + 0.4"
            [attr.fill]="layer.color"
          />
        }
        <!-- Coffee beans float on foam -->
        @if (garnish()?.kind === 'beans') {
          <rect x="0" width="100" [attr.y]="shape().top" height="8" fill="#d8b184" />
        }
        <!-- Muddled fruit and herbs lie at the bottom -->
        @if (muddled(); as color) {
          <g [attr.fill]="color" [attr.transform]="'translate(50 ' + (shape().bottom - 6) + ')'">
            <path d="M-17 4a8 8 0 0 1 14 -7zM-1 5a8 8 0 0 1 15 -3zM-9 -8a7 7 0 0 1 13 -4z" />
          </g>
        }
      </g>
      <path
        [attr.d]="shape().bowl + (shape().extra ?? '')"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linejoin="round"
        stroke-linecap="round"
      />
      @if (garnish(); as g) {
        @switch (g.kind) {
          @case ('salt') {
            <path
              [attr.d]="'M' + shape().rim[0] + ' ' + shape().rim[2] + 'H' + shape().rim[1]"
              stroke="currentColor"
              stroke-width="8"
              stroke-linecap="round"
            />
            <path
              [attr.d]="'M' + shape().rim[0] + ' ' + shape().rim[2] + 'H' + shape().rim[1]"
              stroke="#fff"
              stroke-width="5"
              stroke-linecap="round"
              stroke-dasharray="0.1 6"
            />
          }
          @case ('beans') {
            <g
              [attr.transform]="'translate(50 ' + (shape().top + 2) + ')'"
              [attr.fill]="g.color"
              stroke="#d8b184"
            >
              @for (bean of ['-11 1', '0 -1', '11 1']; track bean) {
                <g [attr.transform]="'translate(' + bean + ')'">
                  <ellipse rx="5" ry="3.4" stroke="none" />
                  <path d="M-4 0.6Q-1 -1.4 0 0T4 -0.6" fill="none" />
                </g>
              }
            </g>
          }
          @default {
            <g [attr.transform]="garnishPosition()" stroke="currentColor" stroke-width="2">
              @switch (g.kind) {
                @case ('wheel') {
                  <circle r="11" [attr.fill]="g.color" />
                  <path d="M0 -7V7M-6 -3.5L6 3.5M6 -3.5L-6 3.5" stroke="#fff" stroke-width="1.5" />
                }
                @case ('twist') {
                  <path
                    d="M-6 -9C8 -10 8 -1 0 0S-4 11 7 10"
                    fill="none"
                    stroke-width="8"
                    stroke-linecap="round"
                  />
                  <path
                    d="M-6 -9C8 -10 8 -1 0 0S-4 11 7 10"
                    fill="none"
                    [attr.stroke]="g.color"
                    stroke-width="4"
                    stroke-linecap="round"
                  />
                }
                @case ('mint') {
                  <g [attr.fill]="g.color" stroke-linejoin="round">
                    <path d="M0 8C-14 6 -16 -4 -14 -8C-4 -8 0 0 0 8Z" />
                    <path d="M0 8C14 6 16 -4 14 -8C4 -8 0 0 0 8Z" />
                    <path d="M0 8C-8 -2 -5 -12 0 -16C5 -12 8 -2 0 8Z" />
                  </g>
                }
                @case ('cherry') {
                  <path d="M0 0C0 -8 4 -13 10 -15" fill="none" stroke-linecap="round" />
                  <circle r="7" [attr.fill]="g.color" />
                }
              }
            </g>
          }
        }
      }
    </svg>
  `,
})
export class DrinkGlass {
  cocktail = input.required<Cocktail>();

  protected clipId = `glass-${nextId++}`;
  protected shape = computed(() => shapeFor(this.cocktail().glassType));
  protected garnish = computed(() => garnishFor(this.cocktail().garnish));

  protected garnishPosition = computed(() => {
    const [, right, y] = this.shape().rim;
    return `translate(${right - 7} ${y - 2})`;
  });

  protected muddled = computed(() => {
    const solid = this.cocktail().ingredients.find(
      ({ name, unit }) => unit === 'whole' || (unit === 'leaves' && /mint/i.test(name)),
    );
    return solid && ingredientColor(solid.name);
  });

  protected layers = computed(() => {
    const { top, bottom } = this.shape();
    const liquids = this.cocktail().ingredients.filter((i) => i.unit === 'cl');
    // Syrups are the heaviest part and sink to the bottom.
    const heavy = (name: string) => /syrup|grenadine|sugar/i.test(name);
    const poured = [
      ...liquids.filter((i) => heavy(i.name)),
      ...liquids.filter((i) => !heavy(i.name)),
    ];
    // Even a small splash has to stay visible.
    const total = poured.reduce((sum, i) => sum + i.amount, 0);
    const shares = poured.map((i) => Math.max(i.amount / total, 0.08));
    const scale = (bottom - top) / shares.reduce((sum, share) => sum + share, 0);

    let y = bottom;
    return poured.map((ingredient, index) => {
      const height = shares[index] * scale;
      y -= height;
      return { y, height, color: ingredientColor(ingredient.name) };
    });
  });
}
