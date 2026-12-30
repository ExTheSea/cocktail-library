import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  OnInit,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { GuestService } from '../services/guest.service';
import { OrderService } from '../services/order.service';
import { Icon } from './icon';

/** Tap who an order is for, or type a name that is not on the guest list. */
@Component({
  selector: 'app-guest-picker',
  imports: [Icon],
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @let t = i18n.t().guests;
    @if (guests.here().length || noName()) {
      <div class="flex flex-wrap gap-2">
        @for (guest of guests.here(); track guest.name) {
          @let ordered = orderService.guestsWithOpenOrders().has(guest.name);
          <button
            type="button"
            class="inline-flex min-h-11 items-center gap-1.5 rounded-full border-[1.5px] px-4 font-semibold"
            [class]="
              selected() === guest.name
                ? 'border-action bg-action text-on-action'
                : ordered
                  ? 'border-line text-muted'
                  : 'border-line bg-paper'
            "
            [attr.aria-pressed]="selected() === guest.name"
            [attr.aria-label]="ordered ? t.hasOrdered(guest.name) : null"
            (click)="picked.emit(guest.name)"
          >
            @if (ordered) {
              <app-icon name="check" [size]="17" />
            }
            {{ guest.name }}
          </button>
        }
        @if (noName()) {
          <button
            type="button"
            class="min-h-11 rounded-full border-[1.5px] border-dashed border-line px-4 font-semibold"
            (click)="hadName.set(false); picked.emit('')"
          >
            {{ t.noName }}
          </button>
        }
        @if (guests.here().length) {
          <button
            type="button"
            class="min-h-11 px-2 font-semibold underline underline-offset-4"
            [attr.aria-expanded]="typing()"
            (click)="type()"
          >
            {{ t.someoneElse }}
          </button>
        }
      </div>
    }
    @if (typing() || !guests.here().length) {
      <div class="mt-2 flex gap-2">
        <input
          #field
          class="field min-w-0 flex-1"
          autocomplete="off"
          enterkeyhint="done"
          [attr.list]="listId"
          [attr.aria-label]="t.name"
          [placeholder]="t.name"
          [value]="start"
          (input)="typed.emit(field.value)"
          (keydown.enter)="done(field.value)"
        />
        <datalist [id]="listId">
          @for (guest of guests.away(); track guest.name) {
            <option [value]="guest.name"></option>
          }
        </datalist>
        <button type="button" class="btn btn-quiet" (click)="done(field.value)">
          {{ t.useName }}
        </button>
      </div>
    }
  `,
})
export class GuestPicker implements OnInit {
  private static count = 0;

  protected i18n = inject(I18n);
  protected guests = inject(GuestService);
  protected orderService = inject(OrderService);
  private injector = inject(Injector);

  selected = input('');
  /** Offer to go on without a name; always offered when there is a name to take off. */
  optional = input(false);
  /** Every keystroke, for a view that should not lose a half-confirmed name. */
  typed = output<string>();
  /** The chosen name, or an empty string for none. */
  picked = output<string>();

  protected hadName = signal(false);
  protected noName = computed(() => this.optional() || this.hadName());
  protected typing = signal(false);
  protected start = '';
  protected listId = `away-guests-${GuestPicker.count++}`;
  private field = viewChild<ElementRef<HTMLInputElement>>('field');

  constructor() {
    // Sending the order takes the guest away: the typed name must not linger for the next one.
    effect(() => {
      const element = this.field()?.nativeElement;
      if (this.selected() || !element?.value.trim()) return;
      element.value = '';
      this.start = '';
      this.typing.set(false);
    });
  }

  ngOnInit() {
    const name = this.selected();
    this.hadName.set(!!name);
    if (name && !this.guests.here().some((guest) => guest.name === name)) {
      this.start = name;
      this.typing.set(true);
    }
  }

  protected type() {
    this.typing.set(!this.typing());
    afterNextRender(() => this.field()?.nativeElement.focus(), { injector: this.injector });
  }

  protected done(typed: string) {
    const name = this.guests.arrive(typed);
    if (!name) return;
    this.typing.set(false);
    this.start = '';
    this.picked.emit(name);
  }
}
