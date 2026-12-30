import { Component, input, ChangeDetectionStrategy } from '@angular/core';

export type IconName =
  'menu' | 'orders' | 'bar' | 'shopping' | 'search' | 'plus' | 'minus' | 'check' | 'close' | 'back';

@Component({
  selector: 'app-icon',
  host: { class: 'inline-flex shrink-0', 'aria-hidden': 'true' },
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.25"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      @switch (name()) {
        @case ('menu') {
          <path d="M3 9h18M3 21h18M6 9V4h3v5M13 9l-1-5h6l-1 5M6 21l-1-7h5l-1 7M14 21v-7h4v7" />
        }
        @case ('orders') {
          <path d="M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21zM9 8h6M9 12h6" />
        }
        @case ('bar') {
          <path d="M4 4h16l-8 9zM12 13v7M8 20h8M7 7.5h10" />
        }
        @case ('shopping') {
          <path d="M5 8h14l1 13H4zM9 11V6a3 3 0 0 1 6 0v5" />
        }
        @case ('search') {
          <circle cx="11" cy="11" r="7" />
          <path d="m20.5 20.5-4.5-4.5" />
        }
        @case ('plus') {
          <path d="M5 12h14M12 5v14" />
        }
        @case ('minus') {
          <path d="M5 12h14" />
        }
        @case ('check') {
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        }
        @case ('close') {
          <path d="M6 6l12 12M18 6 6 18" />
        }
        @case ('back') {
          <path d="m14.5 5-7 7 7 7" />
        }
      }
    </svg>
  `,
})
export class Icon {
  name = input.required<IconName>();
  size = input(22);
}
