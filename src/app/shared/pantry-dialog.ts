import { ChangeDetectionStrategy, Component, ElementRef, inject, viewChild } from '@angular/core';
import { INGREDIENT_GROUPS } from '../data/ingredients';
import { I18n } from '../i18n/i18n.service';
import { PantryService } from '../services/pantry.service';
import { Icon } from './icon';

/** Tick off what is at home. */
@Component({
  selector: 'app-pantry-dialog',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @let t = i18n.t().pantry;
    <dialog
      #dialog
      aria-labelledby="pantry-title"
      class="m-auto max-h-[92dvh] w-[min(46rem,calc(100vw-1rem))] flex-col overflow-hidden rounded-xl bg-ground text-ink backdrop:bg-black/55 open:flex"
      (click)="$event.target === dialog && dialog.close()"
    >
      <header class="flex items-start gap-3 px-4 pt-4 sm:px-6">
        <div class="flex-1">
          <h2 id="pantry-title" class="page-title">{{ t.title }}</h2>
          <p class="mt-2 text-muted">{{ t.hint }}</p>
        </div>
        <button
          type="button"
          class="icon-btn btn-quiet"
          [attr.aria-label]="t.close"
          (click)="dialog.close()"
        >
          <app-icon name="close" />
        </button>
      </header>

      <div class="min-h-0 flex-1 overflow-auto px-4 pb-5 sm:px-6">
        <div class="mt-3 flex gap-2">
          <button type="button" class="btn btn-quiet" (click)="pantry.setStock(all, true)">
            {{ t.haveAll }}
          </button>
          <button type="button" class="btn btn-quiet" (click)="pantry.setStock(all, false)">
            {{ t.haveNone }}
          </button>
        </div>
        @for (shelf of shelves; track shelf.group) {
          <h3 class="section-title mb-2 mt-5">{{ t.groups[shelf.group] }}</h3>
          <div class="flex flex-wrap gap-2">
            @for (item of shelf.items; track item) {
              @let atHome = pantry.has(item);
              <button
                type="button"
                class="inline-flex min-h-11 items-center gap-1.5 rounded-full border-[1.5px] px-3.5 text-left font-semibold"
                [class]="
                  atHome
                    ? 'border-action bg-action text-on-action'
                    : 'border-dashed border-line text-muted'
                "
                [attr.aria-pressed]="atHome"
                (click)="pantry.setStock([item], !atHome)"
              >
                <app-icon [name]="atHome ? 'check' : 'plus'" [size]="17" />
                {{ i18n.term(item) }}
              </button>
            }
          </div>
        }
      </div>

      <footer class="border-t-[1.5px] border-line bg-paper px-4 py-2.5 sm:px-6">
        <button
          type="button"
          class="btn btn-primary w-full"
          (click)="pantry.onlyMakeable.set(true); dialog.close()"
        >
          {{ t.show(pantry.makeable().length) }}
        </button>
      </footer>
    </dialog>
  `,
})
export class PantryDialog {
  protected i18n = inject(I18n);
  protected pantry = inject(PantryService);
  protected shelves = INGREDIENT_GROUPS;
  protected all = INGREDIENT_GROUPS.flatMap(({ items }) => items);

  private element = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open() {
    this.element().nativeElement.showModal();
  }
}
