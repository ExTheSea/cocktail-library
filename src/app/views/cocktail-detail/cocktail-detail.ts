import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ingredientColor } from '../../data/ingredient-colors';
import { I18n } from '../../i18n/i18n.service';
import { GuestViewService } from '../../services/guest-view.service';
import { OrderService } from '../../services/order.service';
import { PantryService } from '../../services/pantry.service';
import { Alternatives } from '../../shared/alternatives';
import { DrinkGlass } from '../../shared/drink-glass';
import { GuestPicker } from '../../shared/guest-picker';
import { Icon } from '../../shared/icon';
import { Stepper } from '../../shared/stepper';
import { SwapPicker } from '../../shared/swap-picker';

@Component({
  selector: 'app-cocktail-detail',
  imports: [Alternatives, DrinkGlass, GuestPicker, Icon, RouterLink, Stepper, SwapPicker],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './cocktail-detail.html',
})
export class CocktailDetail {
  protected i18n = inject(I18n);
  protected orderService = inject(OrderService);

  protected pantry = inject(PantryService);
  protected guestView = inject(GuestViewService);

  private id = inject(ActivatedRoute).snapshot.paramMap.get('id');
  private drink = computed(() => this.pantry.find(this.id));
  /** Recipe ingredient whose replacements are on show. */
  protected swapping = signal<string | null>(null);

  protected get cocktail() {
    return this.drink();
  }

  protected quantity = computed(() =>
    this.cocktail ? this.orderService.quantityInDraft(this.cocktail.id) : 0,
  );

  protected ingredientColor = ingredientColor;

  /** Whose order is being taken. A guest who was only picked, without a drink, does not count. */
  protected draftGuest = computed(() =>
    this.orderService.draftCount() ? this.orderService.draft().guest.trim() : '',
  );
  protected asking = signal(false);
  /** A guest's special request, for this one order. */
  protected note = signal('');
  private guestDialog = viewChild<ElementRef<HTMLDialogElement>>('guestDialog');

  protected askGuest() {
    this.note.set('');
    this.asking.set(true);
    this.guestDialog()?.nativeElement.showModal();
  }

  protected addFor(guest: string, cocktailId: string) {
    // Guests order for themselves; the host collects drinks and sends them together.
    if (this.guestView.on()) this.orderService.orderNow(guest, cocktailId, this.note());
    else this.orderService.addFor(guest, cocktailId);
    this.guestDialog()?.nativeElement.close();
  }

  protected get strength() {
    const text = this.i18n.t().recipe;
    if (!this.cocktail?.isAlcoholic) return text.alcoholFree;
    return text.strengths[this.cocktail.strength - 1] ?? text.strengths[2];
  }

  protected get difficulty() {
    return this.i18n.t().recipe.difficulties[this.cocktail?.difficulty ?? 'easy'];
  }
}
