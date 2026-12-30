import { ChangeDetectionStrategy, Component, computed, inject, input, model } from '@angular/core';
import { groupOf, GROUPS } from '../data/ingredients';
import { I18n } from '../i18n/i18n.service';
import { OrderGroup } from '../models/order';
import { PantryService } from '../services/pantry.service';
import { sumIngredients, tally } from './totals';

/** Everything to get out before mixing: glasses, garnishes and ingredients of all open drinks. */
@Component({
  selector: 'app-bar-prep',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @let t = i18n.t().prep;
    <details
      #details
      class="rounded-xl border-[1.5px] border-line"
      [open]="open()"
      (toggle)="open.set(details.open)"
    >
      <summary class="cursor-pointer px-4 py-3">
        <span class="text-lg font-extrabold">{{ t.title }}</span>
        <span class="block pl-4 text-muted">{{ t.summary(glassCount(), ingredientCount()) }}</span>
      </summary>
      <div class="grid gap-x-10 gap-y-5 px-4 pb-4 pt-1 md:grid-cols-2">
        <div class="space-y-5">
          <section>
            <h2 class="section-title">{{ t.glasses }}</h2>
            <ul class="mt-1 grid grid-cols-2 gap-x-4">
              @for (glass of glasses(); track glass.name) {
                <li class="flex items-baseline gap-2 py-1 text-lg leading-tight">
                  <span class="shrink-0 text-xl font-extrabold tabular-nums">{{
                    glass.count
                  }}</span>
                  {{ i18n.term(glass.name) }}
                </li>
              }
            </ul>
          </section>
          @if (garnishes().length) {
            <section>
              <h2 class="section-title">{{ t.garnishes }}</h2>
              <ul class="mt-1 grid grid-cols-2 gap-x-4">
                @for (garnish of garnishes(); track garnish.name) {
                  <li class="flex items-baseline gap-2 py-1 text-lg leading-tight">
                    <span class="shrink-0 text-xl font-extrabold tabular-nums"
                      >{{ garnish.count }} ×</span
                    >
                    {{ i18n.term(garnish.name) }}
                  </li>
                }
              </ul>
            </section>
          }
        </div>
        <div class="space-y-5">
          @for (shelf of shelves(); track shelf.group) {
            <section>
              <h2 class="section-title">{{ i18n.t().pantry.groups[shelf.group] }}</h2>
              <ul>
                @for (item of shelf.items; track item.name + item.unit) {
                  <li
                    class="flex items-baseline justify-between gap-4 border-b border-line py-1.5 text-lg"
                  >
                    <span class="leading-tight">
                      {{ i18n.term(item.name) }}
                      @if (item.missing) {
                        <span class="block text-sm font-bold text-late">{{
                          i18n.t().pantry.notAtHome
                        }}</span>
                      }
                    </span>
                    <span class="shrink-0 text-xl font-extrabold tabular-nums">{{
                      i18n.amount(item)
                    }}</span>
                  </li>
                }
              </ul>
            </section>
          }
        </div>
      </div>
    </details>
  `,
})
export class BarPrep {
  protected i18n = inject(I18n);
  private pantry = inject(PantryService);

  batches = input.required<OrderGroup[]>();
  open = model(false);

  private drinks = computed(() =>
    this.batches().flatMap(({ cocktailId, orders }) => {
      const cocktail = this.pantry.find(cocktailId);
      return cocktail ? [{ cocktail, count: orders.length }] : [];
    }),
  );

  protected glasses = computed(() =>
    tally(this.drinks().map(({ cocktail, count }) => ({ name: cocktail.glassType, count }))),
  );
  protected glassCount = computed(() => this.glasses().reduce((sum, { count }) => sum + count, 0));
  protected garnishes = computed(() =>
    tally(
      this.drinks()
        .map(({ cocktail, count }) => ({ name: cocktail.garnish, count }))
        .filter(({ name }) => name !== 'No garnish'),
    ),
  );

  /** Sorted by where things are kept, as in "What is at home?". */
  protected shelves = computed(() => {
    const items = sumIngredients(
      this.drinks().map(({ cocktail, count }) => ({ ingredients: cocktail.ingredients, count })),
    ).sort((a, b) =>
      this.i18n.term(a.name).localeCompare(this.i18n.term(b.name), this.i18n.language()),
    );
    return GROUPS.map((group) => ({
      group,
      items: items.filter((item) => (groupOf(item.name) ?? 'fresh') === group),
    })).filter((shelf) => shelf.items.length);
  });
  protected ingredientCount = computed(
    () => new Set(this.shelves().flatMap(({ items }) => items.map((item) => item.name))).size,
  );
}
