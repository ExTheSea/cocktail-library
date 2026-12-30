import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { I18n } from './i18n/i18n.service';
import { Navbar } from './navbar/navbar';
import { OrderService } from './services/order.service';

@Component({
  selector: 'app-root',
  imports: [Navbar, RouterOutlet],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './app.html',
})
export class App {
  protected i18n = inject(I18n);
  protected orderService = inject(OrderService);

  constructor() {
    inject(Router).events.subscribe((event) => {
      if (event instanceof NavigationEnd) this.orderService.dismissUndo();
    });
  }
}
