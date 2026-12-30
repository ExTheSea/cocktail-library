import { NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  inject,
  Injector,
  signal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../i18n/i18n.service';
import { Order, OrderGroup } from '../../models/order';
import { ClockService } from '../../services/clock.service';
import { groupOrders, OrderService } from '../../services/order.service';
import { PantryService } from '../../services/pantry.service';
import { Alternatives } from '../../shared/alternatives';
import { DrinkGlass } from '../../shared/drink-glass';
import { GuestName } from '../../shared/guest-name';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-bartender-view',
  imports: [Alternatives, DrinkGlass, GuestName, Icon, NgTemplateOutlet, RouterLink],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './bartender-view.html',
})
export class BartenderView {
  protected i18n = inject(I18n);
  protected orderService = inject(OrderService);
  protected clock = inject(ClockService);
  private pantry = inject(PantryService);

  /** Identical drinks are made together; the batch with the longest wait comes first. */
  protected batches = computed(() => groupOrders(this.orderService.waiting()));

  /** Finished drinks stay on show per order, until they are with whoever ordered them. */
  protected toHandOut = computed(() =>
    this.orderService
      .tickets()
      .map((ticket) => ({
        ...ticket,
        ready: ticket.orders.filter((order) => order.status === 'ready'),
      }))
      .filter((ticket) => ticket.ready.length > 0)
      .map((ticket) => ({ ...ticket, lines: groupOrders(ticket.ready) })),
  );

  private injector = inject(Injector);
  private lastFinish = 0;

  private selectedKey = signal<string | null>(null);
  /** The recipe on show: the one picked, otherwise whatever is next. */
  protected current = computed<OrderGroup | undefined>(
    () => this.batches().find((batch) => batch.key === this.selectedKey()) ?? this.batches()[0],
  );

  protected findCocktail = (id: string) => this.pantry.find(id);

  constructor() {
    this.keepScreenOn();
  }

  protected select(key: string, row: HTMLElement) {
    this.selectedKey.set(key);
    // On phones the recipe above folds away, which can push this row off the screen.
    this.afterRender(() => row.scrollIntoView({ block: 'nearest' }));
  }

  protected finish(orders: Order[], page: HTMLElement) {
    // The next drink's button takes the place of this one: ignore an accidental double tap.
    const now = Date.now();
    if (now - this.lastFinish < 600) return;
    this.lastFinish = now;

    const batchesBefore = this.batches().length;
    this.orderService.setStatus(orders, 'ready');
    if (this.batches().length < batchesBefore) {
      this.afterRender(() => page.scrollTo({ top: 0 }));
    }
  }

  protected scrollToHandOut() {
    document.getElementById('hand-out')?.scrollIntoView({ behavior: 'smooth' });
  }

  private afterRender(callback: () => void) {
    afterNextRender(callback, { injector: this.injector });
  }

  /** "Anna (2), Tom" */
  protected guests(batch: OrderGroup) {
    const counts = new Map<string, number>();
    for (const { guest } of batch.orders) counts.set(guest, (counts.get(guest) ?? 0) + 1);
    return [...counts]
      .map(([name, n]) => this.i18n.guest(name) + (n > 1 ? ` (${n})` : ''))
      .join(', ');
  }

  /** Nobody wants to unlock a phone with wet hands. */
  private keepScreenOn() {
    let lock: WakeLockSentinel | undefined;
    let left = false;
    const request = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const granted = await navigator.wakeLock?.request('screen');
        if (left) await granted?.release();
        else lock = granted;
      } catch {
        // Not available, e.g. in battery saver mode.
      }
    };
    void request();
    // The browser drops the lock whenever the page is hidden.
    document.addEventListener('visibilitychange', request);
    inject(DestroyRef).onDestroy(() => {
      left = true;
      document.removeEventListener('visibilitychange', request);
      void lock?.release();
    });
  }
}
