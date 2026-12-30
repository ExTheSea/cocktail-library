import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { GuestViewService } from '../services/guest-view.service';

/** Takes the place of the navigation in the guest view. Asks first, so a stray tap does nothing. */
@Component({
  selector: 'app-guest-view-bar',
  host: { class: 'block shrink-0' },
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @let t = i18n.t().guestView;
    <div class="scheme-dark bg-ground px-4 pb-[env(safe-area-inset-bottom)] text-center text-muted">
      <button
        type="button"
        class="min-h-11 px-4 text-sm font-semibold"
        (click)="dialog.showModal()"
      >
        {{ t.leave }}
      </button>
    </div>
    <dialog
      #dialog
      aria-labelledby="leave-title"
      class="m-auto w-[min(26rem,calc(100vw-1rem))] rounded-xl bg-ground p-5 text-ink backdrop:bg-black/55"
      (click)="$event.target === dialog && dialog.close()"
    >
      <h2 id="leave-title" class="page-title">{{ t.leaveTitle }}</h2>
      <p class="mb-5 mt-3 text-muted">{{ t.leaveHint }}</p>
      <div class="flex gap-2">
        <button type="button" class="btn btn-primary flex-1" (click)="dialog.close()">
          {{ t.stay }}
        </button>
        <button type="button" class="btn btn-quiet" (click)="guestView.on.set(false)">
          {{ t.confirmLeave }}
        </button>
      </div>
    </dialog>
  `,
})
export class GuestViewBar {
  protected i18n = inject(I18n);
  protected guestView = inject(GuestViewService);
}
