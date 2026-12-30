import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { COCKTAILS } from '../../data/cocktails';
import { ShoppingService } from '../../services/shopping.service';
import { formatAmount } from '../../shared/amount';
import { DrinkGlass } from '../../shared/drink-glass';
import { Stepper } from '../../shared/stepper';

@Component({
  selector: 'app-shopping-view',
  imports: [DrinkGlass, Stepper],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './shopping-view.html',
})
export class ShoppingView {
  protected shopping = inject(ShoppingService);
  protected cocktails = COCKTAILS;
  protected formatAmount = formatAmount;

  protected copyState = signal<'idle' | 'copied' | 'failed'>('idle');
  private copyTimer?: ReturnType<typeof setTimeout>;

  protected async copyList() {
    const text = this.shopping
      .list()
      .map((item) => `- [ ] ${formatAmount(item)} ${item.name}`)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      this.copyState.set('copied');
    } catch {
      this.copyState.set('failed');
    }
    clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => this.copyState.set('idle'), 3000);
  }
}
