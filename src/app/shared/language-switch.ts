import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { LANGUAGES } from '../i18n/language';

const NAMES = { en: 'English', de: 'Deutsch' };

@Component({
  selector: 'app-language-switch',
  host: {
    class: 'flex shrink-0 overflow-hidden rounded-[0.625rem] border-[1.5px] border-line',
    role: 'group',
    '[attr.aria-label]': 'i18n.t().languageLabel',
  },
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @for (language of languages; track language) {
      <button
        type="button"
        class="min-h-11 min-w-12 px-3 font-bold uppercase focus-visible:-outline-offset-3"
        [class]="i18n.language() === language ? 'bg-action text-on-action' : 'text-ink'"
        [attr.lang]="language"
        [attr.aria-label]="names[language]"
        [attr.aria-pressed]="i18n.language() === language"
        (click)="i18n.language.set(language)"
      >
        {{ language }}
      </button>
    }
  `,
})
export class LanguageSwitch {
  protected i18n = inject(I18n);
  protected languages = LANGUAGES;
  protected names = NAMES;
}
