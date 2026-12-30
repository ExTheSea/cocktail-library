import {
  Component,
  computed,
  ElementRef,
  inject,
  signal,
  ViewChild,
  ChangeDetectionStrategy,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, NavigationStart, Router, RouterLink } from '@angular/router';
import { Filter, searchCocktails } from '../../data/cocktail-lookup';
import { I18n } from '../../i18n/i18n.service';
import { MENU_SECTIONS, MixedCocktail } from '../../models/cocktail';
import { GuestViewService } from '../../services/guest-view.service';
import { OrderService } from '../../services/order.service';
import { PantryService } from '../../services/pantry.service';
import { DrinkFilter } from '../../shared/drink-filter';
import { DrinkGlass } from '../../shared/drink-glass';
import { LanguageSwitch } from '../../shared/language-switch';

@Component({
  selector: 'app-browse-view',
  imports: [DrinkFilter, DrinkGlass, LanguageSwitch, RouterLink],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './browse-view.html',
})
export class BrowseView {
  protected i18n = inject(I18n);
  protected pantry = inject(PantryService);
  protected guestView = inject(GuestViewService);
  private orderService = inject(OrderService);
  private router = inject(Router);

  query = signal('');
  filter = signal<Filter>('All');
  cocktails = computed(() =>
    searchCocktails(
      this.query(),
      this.filter(),
      this.i18n.language(),
      // Guests can't be offered what can't be made.
      this.guestView.on() ? this.pantry.makeable() : this.pantry.menu(),
    ),
  );

  protected sections = computed(() =>
    MENU_SECTIONS.map((section) => ({
      section,
      drinks: this.cocktails().filter((cocktail) => cocktail.section === section),
    })).filter(({ drinks }) => drinks.length),
  );

  private scrollPos = 0;
  @ViewChild('scrollContainer') private scrollEl?: ElementRef<HTMLElement>;

  constructor() {
    // This view is kept alive by CustomReuseStrategy, but the browser drops the
    // scroll offset while it is detached, so save it on leaving and restore it on return.
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      const element = this.scrollEl?.nativeElement;
      if (!element?.isConnected) return;
      if (event instanceof NavigationStart) this.scrollPos = element.scrollTop;
      if (event instanceof NavigationEnd) element.scrollTop = this.scrollPos;
    });
  }

  /** Names of what is not at home, or an empty string. */
  protected missing(cocktail: MixedCocktail) {
    return cocktail.ingredients
      .filter((ingredient) => ingredient.missing)
      .map((ingredient) => this.i18n.term(ingredient.name))
      .join(', ');
  }

  /** Starts the guest view with a fresh menu. */
  protected handOver(page: HTMLElement) {
    this.orderService.dismissUndo();
    this.query.set('');
    this.filter.set('All');
    this.guestView.on.set(true);
    page.scrollTo({ top: 0 });
  }

  clearSearch() {
    this.query.set('');
    this.filter.set('All');
    if (!this.guestView.on()) this.pantry.onlyMakeable.set(false);
  }
}
