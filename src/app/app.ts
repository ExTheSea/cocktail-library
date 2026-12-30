import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { I18n } from './i18n/i18n.service';
import { Navbar } from './navbar/navbar';
import { GuestViewService } from './services/guest-view.service';
import { OrderService } from './services/order.service';
import { GuestViewBar } from './shared/guest-view-bar';

@Component({
  selector: 'app-root',
  imports: [GuestViewBar, Navbar, RouterLink, RouterOutlet],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './app.html',
})
export class App {
  protected i18n = inject(I18n);
  protected orderService = inject(OrderService);
  protected guestView = inject(GuestViewService);

  /** The order screen shows the unsent order itself. */
  protected takingOrder = signal(false);

  constructor() {
    inject(Router).events.subscribe((event) => {
      if (!(event instanceof NavigationEnd)) return;
      this.orderService.dismissUndo();
      this.takingOrder.set(event.urlAfterRedirects.startsWith('/waiter'));
    });
  }
}
