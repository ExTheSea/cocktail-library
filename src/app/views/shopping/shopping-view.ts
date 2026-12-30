import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { I18n } from '../../i18n/i18n.service';
import { PantryService } from '../../services/pantry.service';
import { ShoppingService } from '../../services/shopping.service';
import { DrinkGlass } from '../../shared/drink-glass';
import { Stepper } from '../../shared/stepper';

@Component({
  selector: 'app-shopping-view',
  imports: [DrinkGlass, Stepper],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './shopping-view.html',
})
export class ShoppingView {
  protected i18n = inject(I18n);
  protected shopping = inject(ShoppingService);
  protected cocktails = inject(PantryService).drinks;

  protected copyState = signal<'idle' | 'copied' | 'failed'>('idle');
  private copyTimer?: ReturnType<typeof setTimeout>;

  protected async copyList() {
    const text = this.shopping
      .list()
      .map((item) => `- [ ] ${this.i18n.amount(item)} ${this.i18n.term(item.name)}`)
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
