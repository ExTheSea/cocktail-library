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
  private router = inject(Router);

  query = signal('');
  filter = signal<Filter>('All');
  cocktails = computed(() => searchCocktails(this.query(), this.filter(), this.i18n.language()));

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

  clearSearch() {
    this.query.set('');
    this.filter.set('All');
  }
}
