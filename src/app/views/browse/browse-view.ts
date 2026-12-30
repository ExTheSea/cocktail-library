import {
  afterRenderEffect,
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
import { MENU_SECTIONS, MenuSection, MixedCocktail } from '../../models/cocktail';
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

  private scrolledTo = signal<MenuSection | null>(null);
  /** The section in view; the first one when a search removed it. */
  protected currentSection = computed(() => {
    const shown = this.sections().map(({ section }) => section);
    const current = this.scrolledTo();
    return current && shown.includes(current) ? current : shown[0];
  });
  /** A tapped section stays marked until the next touch, even if the page ends before its top. */
  private jumped = false;

  private scrollPos = 0;
  @ViewChild('scrollContainer') private scrollEl?: ElementRef<HTMLElement>;
  @ViewChild('sectionBar') private barEl?: ElementRef<HTMLElement>;

  constructor() {
    // On narrow phones the section bar is wider than the screen; keep the marked one visible.
    afterRenderEffect(() => {
      this.currentSection();
      this.showCurrentSection();
    });

    // This view is kept alive by CustomReuseStrategy, but the browser drops the
    // scroll offset while it is detached, so save it on leaving and restore it on return.
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      const element = this.scrollEl?.nativeElement;
      if (!element?.isConnected) return;
      if (event instanceof NavigationStart) this.scrollPos = element.scrollTop;
      if (event instanceof NavigationEnd) {
        element.scrollTop = this.scrollPos;
        this.showCurrentSection();
      }
    });
  }

  private showCurrentSection() {
    const bar = this.barEl?.nativeElement;
    const active = bar?.querySelector<HTMLElement>('[aria-current]');
    if (!bar || !active) return;
    bar.scrollLeft = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2;
  }

  protected jumpTo(section: MenuSection) {
    const page = this.scrollEl?.nativeElement;
    const target = page?.querySelector<HTMLElement>(`[data-section="${section}"]`);
    if (!target) return;
    this.jumped = true;
    this.scrolledTo.set(section);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.querySelector('h2')?.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  }

  /** A method, as `jumped = false` in the template would make Angular cancel the event. */
  protected release() {
    this.jumped = false;
  }

  protected followScroll() {
    const page = this.scrollEl?.nativeElement;
    if (!page || this.jumped) return;
    // The line that decides moves from top to bottom with the page, so that short sections at the
    // end get their turn too.
    const progress = page.scrollTop / Math.max(page.scrollHeight - page.clientHeight, 1);
    const line = page.getBoundingClientRect().top + 60 + progress * (page.clientHeight - 60);
    const passed = [...page.querySelectorAll<HTMLElement>('[data-section]')].filter(
      (section) => section.getBoundingClientRect().top <= line,
    );
    this.scrolledTo.set((passed.at(-1)?.dataset['section'] as MenuSection) ?? null);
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
