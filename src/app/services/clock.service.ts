import { inject, Injectable, signal } from '@angular/core';
import { I18n } from '../i18n/i18n.service';

@Injectable({ providedIn: 'root' })
export class ClockService {
  private i18n = inject(I18n);

  /** Current time, refreshed often enough for "4 min" style labels. */
  readonly now = signal(Date.now());

  constructor() {
    const tick = () => this.now.set(Date.now());
    setInterval(tick, 10_000);
    // Timers are throttled in the background, so catch up when the screen comes back on.
    document.addEventListener('visibilitychange', tick);
  }

  minutesSince(time: number) {
    return Math.max(0, Math.floor((this.now() - time) / 60_000));
  }

  waited(time: number) {
    const minutes = this.minutesSince(time);
    const text = this.i18n.t().time;
    if (minutes < 1) return text.justNow;
    if (minutes < 60) return text.minutes(minutes);
    return text.hours(Math.floor(minutes / 60), minutes % 60);
  }

  /** A guest has been waiting long enough that the drink should jump out. */
  isLate(time: number) {
    return this.minutesSince(time) >= 10;
  }
}
