import { Component, inject, input, output, ChangeDetectionStrategy } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { Icon } from './icon';

/** Minus, count, plus. */
@Component({
  selector: 'app-stepper',
  imports: [Icon],
  host: { class: 'inline-flex items-center shrink-0' },
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <button
      type="button"
      class="icon-btn btn-quiet"
      [attr.aria-label]="i18n.t().stepper.less(label())"
      [disabled]="count() === 0"
      [class.opacity-40]="count() === 0"
      (click)="step.emit(-1)"
    >
      <app-icon name="minus" [size]="18" />
    </button>
    <span class="w-9 text-center text-lg font-extrabold tabular-nums" aria-live="polite">{{
      count()
    }}</span>
    <button
      type="button"
      class="icon-btn btn-quiet"
      [attr.aria-label]="i18n.t().stepper.more(label())"
      (click)="step.emit(1)"
    >
      <app-icon name="plus" [size]="18" />
    </button>
  `,
})
export class Stepper {
  protected i18n = inject(I18n);

  count = input.required<number>();
  label = input.required<string>();
  step = output<number>();
}
