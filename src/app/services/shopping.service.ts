import { computed, inject, Injectable } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { Ingredient } from '../models/cocktail';
import { PantryService } from './pantry.service';
import { storedSignal } from './stored-signal';

@Injectable({ providedIn: 'root' })
export class ShoppingService {
  private i18n = inject(I18n);
  private pantry = inject(PantryService);

  /** Number of drinks planned, per cocktail id. */
  readonly servings = storedSignal<Partial<Record<string, number>>>(
    'cocktail-library.shopping',
    {},
    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
  );

  readonly total = computed(() =>
    Object.values(this.servings()).reduce<number>((sum, n) => sum + (n ?? 0), 0),
  );

  /** Ingredients of all planned drinks after swaps, summed per name and unit, sorted as they are shown. */
  readonly list = computed(() => {
    const totals = new Map<string, Ingredient>();
    for (const [id, count = 0] of Object.entries(this.servings())) {
      for (const { name, amount, unit } of this.pantry.find(id)?.ingredients ?? []) {
        const key = `${name}|${unit}`;
        const sum = (totals.get(key)?.amount ?? 0) + amount * count;
        totals.set(key, { name, amount: sum, unit });
      }
    }
    return [...totals.values()].sort((a, b) =>
      this.i18n.term(a.name).localeCompare(this.i18n.term(b.name), this.i18n.language()),
    );
  });

  change(id: string, by: number) {
    this.servings.update((servings) => {
      const { [id]: current = 0, ...rest } = servings;
      const next = current + by;
      return next > 0 ? { ...rest, [id]: next } : rest;
    });
  }

  clear() {
    this.servings.set({});
  }
}
