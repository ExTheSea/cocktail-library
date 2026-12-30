import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Filter, searchCocktails } from '../../data/cocktail-lookup';
import { I18n } from '../../i18n/i18n.service';
import { Order, OrderStatus, Ticket } from '../../models/order';
import { ClockService } from '../../services/clock.service';
import { groupOrders, OrderService } from '../../services/order.service';
import { PantryService } from '../../services/pantry.service';
import { DrinkFilter } from '../../shared/drink-filter';
import { DrinkGlass } from '../../shared/drink-glass';
import { GuestName } from '../../shared/guest-name';
import { Icon } from '../../shared/icon';
import { Stepper } from '../../shared/stepper';

const withStatus = (ticket: Ticket, status: OrderStatus) =>
  ticket.orders.filter((order) => order.status === status);

@Component({
  selector: 'app-waiter-view',
  imports: [DrinkFilter, DrinkGlass, GuestName, Icon, Stepper],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './waiter-view.html',
})
export class WaiterView {
  protected i18n = inject(I18n);
  protected orderService = inject(OrderService);
  protected clock = inject(ClockService);
  private pantry = inject(PantryService);

  protected query = signal('');
  protected filter = signal<Filter>('All');
  protected cocktails = computed(() =>
    searchCocktails(this.query(), this.filter(), this.i18n.language(), this.pantry.menu()),
  );

  /** Open tickets: those with something to bring out first, then the longest waiting. */
  protected openTickets = computed(() =>
    this.orderService
      .tickets()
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
      .filter((ticket) => ticket.ready.length + ticket.waiting.length > 0)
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
    return this.orderService.draftCount() > 0 || this.openTickets().length === 0 ? 'new' : 'open';
  }

  protected summary(orders: Order[]) {
    return groupOrders(orders)
      .map((group) => `${group.orders.length} ${this.i18n.cocktailName(group.cocktailId)}`)
      .join(', ');
  }

  protected send() {
    this.orderService.sendDraft();
    this.reviewing.set(false);
    this.query.set('');
    this.filter.set('All');
    this.showing.set('open');
  }
}
