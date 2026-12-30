import { Component, inject, model, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Filter, FILTERS } from '../data/cocktail-lookup';
import { I18n } from '../i18n/i18n.service';
import { GuestViewService } from '../services/guest-view.service';
import { PantryService } from '../services/pantry.service';
import { Icon } from './icon';
import { PantryDialog } from './pantry-dialog';

/** Search field and quick filters for the drink lists. */
@Component({
  selector: 'app-drink-filter',
  imports: [FormsModule, Icon, PantryDialog],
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
    @if (!guestView.on()) {
      <div class="mt-2 flex flex-wrap gap-2">
        <button
          type="button"
          class="inline-flex min-h-10 items-center gap-1.5 rounded-full border-[1.5px] px-4 font-semibold"
          [class]="
            pantry.onlyMakeable()
              ? 'border-action bg-action text-on-action'
              : 'border-line text-ink'
          "
          [attr.aria-pressed]="pantry.onlyMakeable()"
          (click)="pantry.onlyMakeable.set(!pantry.onlyMakeable())"
        >
          @if (pantry.onlyMakeable()) {
            <app-icon name="check" [size]="18" />
          }
          {{ i18n.t().pantry.onlyMakeable(pantry.makeable().length) }}
        </button>
        <button
          type="button"
          class="min-h-10 px-2 font-semibold underline underline-offset-4"
          (click)="dialog.open()"
        >
          {{ i18n.t().pantry.open }}
        </button>
      </div>
      <app-pantry-dialog #dialog />
    }
  `,
})
export class DrinkFilter {
  protected i18n = inject(I18n);
  protected pantry = inject(PantryService);
  protected guestView = inject(GuestViewService);

  filters = FILTERS;
  query = model('');
  filter = model<Filter>('All');
}
