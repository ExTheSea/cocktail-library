import { Component, inject, model, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Filter, FILTERS } from '../data/cocktail-lookup';
import { I18n } from '../i18n/i18n.service';
import { Icon } from './icon';

/** Search field and quick filters for the drink lists. */
@Component({
  selector: 'app-drink-filter',
  imports: [FormsModule, Icon],
  host: { class: 'block min-w-0' },
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="relative">
      <app-icon name="search" [size]="20" class="absolute left-3.5 top-3.5 text-muted" />
      <input
        type="search"
        class="field pl-11"
        [placeholder]="i18n.t().filter.placeholder"
        [attr.aria-label]="i18n.t().filter.label"
        [(ngModel)]="query"
      />
    </div>
    <div class="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none]">
      @for (option of filters; track option) {
        <button
          type="button"
          class="min-h-10 shrink-0 rounded-full border-[1.5px] px-4 font-semibold"
          [class]="
            filter() === option ? 'border-action bg-action text-on-action' : 'border-line text-ink'
          "
          [attr.aria-pressed]="filter() === option"
          (click)="filter.set(option)"
        >
          {{ i18n.t().filter.options[option] }}
        </button>
      }
    </div>
  `,
})
export class DrinkFilter {
  protected i18n = inject(I18n);

  filters = FILTERS;
  query = model('');
  filter = model<Filter>('All');
}
