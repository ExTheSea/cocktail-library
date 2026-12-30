import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { Cocktail } from '../models/cocktail';

/** What to use when an ingredient is missing. */
@Component({
  selector: 'app-alternatives',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <dl class="space-y-4 text-lg">
      @for (alternative of i18n.recipe(cocktail()).alternatives; track alternative.ingredient) {
        <div>
          <dt class="font-bold">{{ i18n.term(alternative.ingredient) }}</dt>
          <dd>
            <ul class="mt-1 list-outside list-disc space-y-1 pl-6">
              @for (option of alternative.options; track $index) {
                <li class="max-w-prose pl-1 leading-snug">{{ option }}</li>
              }
            </ul>
          </dd>
        </div>
      }
    </dl>
  `,
})
export class Alternatives {
  protected i18n = inject(I18n);
  cocktail = input.required<Cocktail>();
}
