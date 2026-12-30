import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { PantryService, SwapOption } from '../services/pantry.service';
import { Icon } from './icon';

/** Choose what to pour in place of one ingredient of a drink. */
@Component({
  selector: 'app-swap-picker',
  imports: [Icon],
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @let t = i18n.t().pantry;
    @let current = pantry.current(cocktailId(), ingredient());
    <div class="mt-2 flex flex-wrap gap-2 text-base">
      @for (option of pantry.options(cocktailId(), ingredient()); track option.key) {
        <button
          type="button"
          class="inline-flex min-h-11 items-center gap-1.5 rounded-3xl border-[1.5px] px-4 py-1 text-left font-semibold leading-tight"
          [class]="
            option.key === current ? 'border-action bg-action text-on-action' : 'border-line'
          "
          [attr.aria-pressed]="option.key === current"
          (click)="pick(option.key)"
        >
          @if (option.key === current) {
            <app-icon name="check" [size]="17" />
          }
          <span>
            {{ label(option) }}
            @if (!pantry.hasAll(option)) {
              <span class="block text-sm font-normal">{{ t.notAtHome }}</span>
            }
          </span>
        </button>
      }
    </div>
    @let others = pantry.others(cocktailId(), ingredient());
    @if (others.length) {
      <select
        #other
        class="field mt-2"
        [attr.aria-label]="t.other"
        (change)="other.value && pick(other.value)"
      >
        <option value="">{{ t.other }}</option>
        @for (shelf of others; track shelf.group) {
          <optgroup [label]="t.groups[shelf.group]">
            @for (item of shelf.items; track item) {
              <option [value]="item" [selected]="item === current">{{ i18n.term(item) }}</option>
            }
          </optgroup>
        }
      </select>
    }
    <p class="mt-2 text-sm text-muted">{{ t.swapHint }}</p>
  `,
})
export class SwapPicker {
  protected i18n = inject(I18n);
  protected pantry = inject(PantryService);

  cocktailId = input.required<string>();
  /** Name in the recipe. */
  ingredient = input.required<string>();
  picked = output<void>();

  /** "Apricot Liqueur", or with amounts: "3 cl Peach Juice + 1.5 cl Amaretto" */
  protected label({ key, parts }: SwapOption) {
    if (key === this.ingredient()) return this.i18n.term(key);
    return parts
      .map((part) => `${this.i18n.amount(part)} ${this.i18n.term(part.name)}`)
      .join(' + ');
  }

  protected pick(key: string) {
    this.pantry.swap(this.cocktailId(), this.ingredient(), key);
    this.picked.emit();
  }
}
