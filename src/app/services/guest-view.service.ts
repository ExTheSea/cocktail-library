import { inject, Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { storedSignal } from './stored-signal';

/** The menu as handed to guests: only the drinks, none of the host's controls. */
@Injectable({ providedIn: 'root' })
export class GuestViewService {
  /** Kept across a reload, so that guests don't end up among the orders. */
  readonly on = storedSignal<boolean>(
    'cocktail-library.guest-view',
    false,
    (value) => typeof value === 'boolean',
  );
}

/** Keeps guests out of the host's screens, also with the browser's back button. */
export const hostOnly: CanActivateFn = () =>
  !inject(GuestViewService).on() || inject(Router).parseUrl('/');
