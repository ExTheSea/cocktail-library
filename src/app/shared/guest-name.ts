import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { Ticket } from '../models/order';
import { GuestService } from '../services/guest.service';
import { isNamed, OrderService } from '../services/order.service';

/** Who an order is for, with a way to fill in or correct the name after it was sent. */
@Component({
  selector: 'app-guest-name',
  host: { class: 'block min-w-0' },
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @let t = i18n.t().guestName;
    @if (editing()) {
      <input
        #field
        class="field"
        autocomplete="off"
        enterkeyhint="done"
        [attr.aria-label]="t.label(i18n.guest(ticket().guest))"
        [placeholder]="t.placeholder"
        [value]="named() ? ticket().guest : ''"
        [attr.list]="'guests-' + ticket().id"
        (keydown.enter)="save(field.value)"
        (keydown.escape)="editing.set(false)"
        (blur)="save(field.value)"
      />
      <datalist [id]="'guests-' + ticket().id">
        @for (guest of guests.all(); track guest.name) {
          <option [value]="guest.name"></option>
        }
      </datalist>
    } @else {
      <span class="flex flex-wrap items-center gap-x-3">
        <h3 class="min-w-0 text-xl font-extrabold wrap-anywhere">
          {{ i18n.guest(ticket().guest) }}
        </h3>
        <button
          type="button"
          class="min-h-11 text-sm font-semibold underline underline-offset-4"
          [attr.aria-label]="t.label(i18n.guest(ticket().guest))"
          (click)="edit()"
        >
          {{ named() ? t.change : t.add }}
        </button>
      </span>
    }
  `,
})
export class GuestName {
  protected i18n = inject(I18n);
  protected guests = inject(GuestService);
  private orderService = inject(OrderService);
  private injector = inject(Injector);

  ticket = input.required<Ticket>();
  protected named = computed(() => isNamed(this.ticket().guest));
  protected editing = signal(false);
  private field = viewChild<ElementRef<HTMLInputElement>>('field');

  protected edit() {
    this.editing.set(true);
    afterNextRender(() => this.field()?.nativeElement.select(), { injector: this.injector });
  }

  protected save(name: string) {
    // Removing the field can blur it, after Enter has saved or Escape has cancelled.
    if (!this.editing()) return;
    this.editing.set(false);
    this.orderService.assign(this.ticket(), name);
  }
}
