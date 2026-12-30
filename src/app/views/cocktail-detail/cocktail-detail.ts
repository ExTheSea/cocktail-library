import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ingredientColor } from '../../data/ingredient-colors';
import { I18n } from '../../i18n/i18n.service';
import { OrderService } from '../../services/order.service';
import { PantryService } from '../../services/pantry.service';
import { Alternatives } from '../../shared/alternatives';
import { DrinkGlass } from '../../shared/drink-glass';
import { Icon } from '../../shared/icon';
import { Stepper } from '../../shared/stepper';
import { SwapPicker } from '../../shared/swap-picker';

@Component({
  selector: 'app-cocktail-detail',
  imports: [Alternatives, DrinkGlass, Icon, RouterLink, Stepper, SwapPicker],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './cocktail-detail.html',
})
export class CocktailDetail {
  protected i18n = inject(I18n);
  protected orderService = inject(OrderService);

  protected pantry = inject(PantryService);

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

  protected get strength() {
    const text = this.i18n.t().recipe;
    if (!this.cocktail?.isAlcoholic) return text.alcoholFree;
    return text.strengths[this.cocktail.strength - 1] ?? text.strengths[2];
  }

  protected get difficulty() {
    return this.i18n.t().recipe.difficulties[this.cocktail?.difficulty ?? 'easy'];
  }
}
