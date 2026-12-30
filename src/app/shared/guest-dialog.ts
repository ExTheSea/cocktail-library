import { ChangeDetectionStrategy, Component, ElementRef, inject, viewChild } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { GuestService } from '../services/guest.service';
import { Icon } from './icon';

/** Prepare who is here tonight, so that names only need a tap while taking orders. */
@Component({
  selector: 'app-guest-dialog',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @let t = i18n.t().guests;
    <dialog
      #dialog
      aria-labelledby="guests-title"
      class="m-auto max-h-[92dvh] w-[min(34rem,calc(100vw-1rem))] flex-col overflow-hidden rounded-xl bg-ground text-ink backdrop:bg-black/55 open:flex"
      (click)="$event.target === dialog && dialog.close()"
    >
      <header class="flex items-start gap-3 px-4 pt-4 sm:px-6">
        <div class="flex-1">
          <h2 id="guests-title" class="page-title">{{ t.title }}</h2>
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
        <div class="mt-4 flex gap-2">
          <input
            #names
            class="field min-w-0 flex-1"
            autocomplete="off"
            enterkeyhint="done"
            [attr.aria-label]="t.addPlaceholder"
            [placeholder]="t.addPlaceholder"
            (keydown.enter)="add(names)"
          />
          <button type="button" class="btn btn-primary" (click)="add(names)">{{ t.add }}</button>
        </div>

        @if (guests.here().length) {
          <div class="mb-2 mt-5 flex items-center justify-between gap-3">
            <h3 class="section-title">{{ t.here(guests.here().length) }}</h3>
            <button
              type="button"
              class="min-h-11 font-semibold underline underline-offset-4"
              (click)="guests.allLeave()"
            >
              {{ t.newEvening }}
            </button>
          </div>
          <div class="flex flex-wrap gap-2">
            @for (guest of guests.here(); track guest.name) {
              <button
                type="button"
                class="inline-flex min-h-11 items-center gap-1.5 rounded-full border-[1.5px] border-action bg-action px-3.5 font-semibold text-on-action"
                aria-pressed="true"
                (click)="guests.setHere(guest.name, false)"
              >
                <app-icon name="check" [size]="17" />{{ guest.name }}
              </button>
            }
          </div>
        }

        @if (guests.away().length) {
          <h3 class="section-title mb-2 mt-5">{{ t.away }}</h3>
          <ul class="flex flex-wrap gap-2">
            @for (guest of guests.away(); track guest.name) {
              <li
                class="inline-flex items-center rounded-full border-[1.5px] border-dashed border-line text-muted"
              >
                <button
                  type="button"
                  class="inline-flex min-h-11 items-center gap-1.5 pl-3.5 pr-1 font-semibold"
                  aria-pressed="false"
                  (click)="guests.setHere(guest.name, true)"
                >
                  <app-icon name="plus" [size]="17" />{{ guest.name }}
                </button>
                <button
                  type="button"
                  class="icon-btn"
                  [attr.aria-label]="t.remove(guest.name)"
                  (click)="guests.remove(guest.name)"
                >
                  <app-icon name="close" [size]="16" />
                </button>
              </li>
            }
          </ul>
        }
      </div>

      <footer class="border-t-[1.5px] border-line bg-paper px-4 py-2.5 sm:px-6">
        <button type="button" class="btn btn-primary w-full" (click)="add(names); dialog.close()">
          {{ t.done }}
        </button>
      </footer>
    </dialog>
  `,
})
export class GuestDialog {
  protected i18n = inject(I18n);
  protected guests = inject(GuestService);
  private element = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open() {
    this.element().nativeElement.showModal();
  }

  protected add(field: HTMLInputElement) {
    this.guests.add(field.value);
    field.value = '';
  }
}
