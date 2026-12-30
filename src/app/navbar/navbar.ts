import { Component, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { I18n } from '../i18n/i18n.service';
import { OrderService } from '../services/order.service';
import { Icon, IconName } from '../shared/icon';

interface Tab {
  path: string;
  label: string;
  icon: IconName;
  badge: number;
  badgeLabel: string;
  /** Lemon badge: someone has to act on this now. */
  urgent: boolean;
  active: boolean;
}

@Component({
  selector: 'app-navbar',
  imports: [Icon, RouterLink],
  host: { class: 'block shrink-0' },
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './navbar.html',
})
export class Navbar {
  protected i18n = inject(I18n);
  private router = inject(Router);
  private orderService = inject(OrderService);

  private url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected tabs = computed<Tab[]>(() => {
    const section = this.url().split(/[/?#]/)[1] ?? '';
    const ready = this.orderService.ready().length;
    const waiting = this.orderService.waiting().length;
    const text = this.i18n.t().nav;
    const none = { badge: 0, badgeLabel: '', urgent: false };
    return [
      {
        ...none,
        path: '/',
        label: text.menu,
        icon: 'menu',
        active: section === '' || section === 'cocktail',
      },
      {
        path: '/waiter',
        label: text.orders,
        icon: 'orders',
        badge: ready,
        badgeLabel: text.readyToServe,
        urgent: true,
        active: section === 'waiter',
      },
      {
        path: '/bar',
        label: text.bar,
        icon: 'bar',
        badge: waiting,
        badgeLabel: text.toMake,
        urgent: false,
        active: section === 'bar',
      },
      {
        ...none,
        path: '/shop',
        label: text.shopping,
        icon: 'shopping',
        active: section === 'shop',
      },
    ];
  });
}
