import { Component, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { findCocktail } from '../../data/cocktail-lookup';
import { ingredientColor } from '../../data/ingredient-colors';
import { OrderService } from '../../services/order.service';
import { formatAmount } from '../../shared/amount';
import { DrinkGlass } from '../../shared/drink-glass';
import { Icon } from '../../shared/icon';
import { Stepper } from '../../shared/stepper';

@Component({
  selector: 'app-cocktail-detail',
  imports: [DrinkGlass, Icon, RouterLink, Stepper],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './cocktail-detail.html',
})
export class CocktailDetail {
  protected orderService = inject(OrderService);

  protected cocktail = findCocktail(inject(ActivatedRoute).snapshot.paramMap.get('id'));
  protected quantity = computed(() =>
    this.cocktail ? this.orderService.quantityInDraft(this.cocktail.id) : 0,
  );

  protected formatAmount = formatAmount;
  protected ingredientColor = ingredientColor;

  protected get strength() {
    if (!this.cocktail?.isAlcoholic) return 'Alcohol-free';
    return ['Light', 'Medium', 'Strong'][this.cocktail.strength - 1] ?? 'Strong';
  }

  protected get difficulty() {
    return { easy: 'Easy', medium: 'Medium', hard: 'Hard' }[this.cocktail?.difficulty ?? 'easy'];
  }
}
