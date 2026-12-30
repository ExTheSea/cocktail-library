import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Injector,
  signal,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Filter, searchCocktails } from '../../data/cocktail-lookup';
import { I18n } from '../../i18n/i18n.service';
import { DraftLine, Order, OrderStatus, Ticket } from '../../models/order';
import { ClockService } from '../../services/clock.service';
import { GuestService } from '../../services/guest.service';
import { groupOrders, mergeByGuest, OrderService } from '../../services/order.service';
import { PantryService } from '../../services/pantry.service';
import { DrinkFilter } from '../../shared/drink-filter';
import { DrinkGlass } from '../../shared/drink-glass';
import { GuestDialog } from '../../shared/guest-dialog';
import { GuestName } from '../../shared/guest-name';
import { GuestPicker } from '../../shared/guest-picker';
import { Icon } from '../../shared/icon';
import { Stepper } from '../../shared/stepper';

const withStatus = (ticket: Ticket, status: OrderStatus) =>
  ticket.orders.filter((order) => order.status === status);

@Component({
  selector: 'app-waiter-view',
  imports: [
    DrinkFilter,
    DrinkGlass,
    GuestDialog,
    GuestName,
    GuestPicker,
    Icon,
    RouterLink,
    Stepper,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './waiter-view.html',
})
export class WaiterView {
  protected i18n = inject(I18n);
  protected orderService = inject(OrderService);
  protected clock = inject(ClockService);
  protected guests = inject(GuestService);
  private pantry = inject(PantryService);
  private injector = inject(Injector);

  /** Correcting or typing the name; otherwise a chosen guest is shown as a heading. */
  protected choosing = signal(false);
  protected stillToOrder = computed(() => {
    const ordered = this.orderService.guestsWithOpenOrders();
    return this.guests.here().filter((guest) => !ordered.has(guest.name)).length;
  });
  /** What the chosen guest had last, as long as nothing else was picked. */
  protected sameAgain = computed(() => {
    const { guest, lines } = this.orderService.draft();
    return lines.length ? '' : (this.guests.last(guest) ?? []).map(this.describeLine).join(', ');
  });

  protected query = signal('');
  protected filter = signal<Filter>('All');
  protected cocktails = computed(() =>
    searchCocktails(this.query(), this.filter(), this.i18n.language(), this.pantry.menu()),
  );

  /** Open orders per guest: something to bring out first, then the longest waiting. */
  protected openTickets = computed(() =>
    mergeByGuest(
      this.orderService
        .tickets()
        .filter((ticket) => ticket.orders.some((order) => order.status !== 'served')),
    )
      .map((ticket) => ({
        ...ticket,
        ready: withStatus(ticket, 'ready'),
        waiting: withStatus(ticket, 'waiting'),
        lines: (['ready', 'waiting', 'served'] as const).flatMap((status) =>
          groupOrders(withStatus(ticket, status)).map((group) => ({
            ...group,
            key: `${status}|${group.key}`,
            status,
          })),
        ),
      }))
      .sort(
        (a, b) =>
          Number(b.ready.length > 0) - Number(a.ready.length > 0) || a.createdAt - b.createdAt,
      ),
  );

  protected servedTickets = computed(() =>
    this.orderService
      .tickets()
      .filter((ticket) => ticket.orders.every((order) => order.status === 'served'))
      .reverse(),
  );

  /** Small screens show one half at a time; wide ones show both. */
  protected showing = signal<'new' | 'open'>(
    this.initialPane(inject(ActivatedRoute).snapshot.queryParamMap.get('show')),
  );
  protected reviewing = signal(false);

  protected findCocktail = (id: string) => this.pantry.find(id);

  private initialPane(requested: string | null) {
    if (requested === 'new' || requested === 'open') return requested;
    return this.orderService.draftCount() === 0 && this.orderService.ready().length
      ? 'open'
      : 'new';
  }

  protected summary(orders: Order[]) {
    return groupOrders(orders)
      .map((group) => `${group.orders.length} ${this.i18n.cocktailName(group.cocktailId)}`)
      .join(', ');
  }

  private describeLine = ({ cocktailId, quantity, note }: DraftLine) =>
    `${quantity} ${this.i18n.cocktailName(cocktailId)}${note ? ` (${note})` : ''}`;

  /** One of several gets its own line; the next thing to do is to type its note. */
  protected split(index: number, list: HTMLElement) {
    this.orderService.splitDraftLine(index);
    afterNextRender(() => list.querySelectorAll('input')[index + 1]?.focus(), {
      injector: this.injector,
    });
  }

  protected typeGuest(name: string) {
    this.choosing.set(true);
    this.orderService.setDraftGuest(name);
  }

  protected pick(name: string) {
    this.choosing.set(false);
    this.orderService.setDraftGuest(name);
  }

  /** Sends the order and starts the next one, from the top: who is it for? */
  protected send(pane: HTMLElement) {
    this.orderService.sendDraft();
    this.choosing.set(false);
    this.reviewing.set(false);
    this.query.set('');
    this.filter.set('All');
    pane.scrollTo({ top: 0 });
  }
}
