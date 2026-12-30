import { computed, Injectable } from '@angular/core';
import { DraftLine, Guest } from '../models/order';
import { storedSignal } from './stored-signal';

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** Everyone who has been a guest, and who of them is here tonight. */
@Injectable({ providedIn: 'root' })
export class GuestService {
  readonly all = storedSignal<Guest[]>('cocktail-library.guests', [], (value) =>
    Array.isArray(value),
  );
  readonly here = computed(() => this.all().filter((guest) => guest.here));
  readonly away = computed(() => this.all().filter((guest) => !guest.here));

  /** Adds one or more names, separated by commas or line breaks. */
  add(names: string) {
    for (const name of names.split(/[,;\n]/)) this.arrive(name);
  }

  /** Marks a guest as here, adding them if they are new. Returns the name as it is on the list. */
  arrive(typed: string) {
    const name = typed.trim();
    if (!name) return '';
    const known = this.find(name);
    if (known) this.setHere(known.name, true);
    else this.all.update((all) => [...all, { name, here: true }]);
    return known?.name ?? name;
  }

  setHere(name: string, here: boolean) {
    this.all.update((all) =>
      all.map((guest) => (guest.name === name ? { ...guest, here } : guest)),
    );
  }

  /** For the start of a new evening: keeps the names, but nobody is here yet. */
  allLeave() {
    this.all.update((all) => all.map((guest) => ({ ...guest, here: false })));
  }

  remove(name: string) {
    this.all.update((all) => all.filter((guest) => guest.name !== name));
  }

  /** What this guest ordered last, also after served orders were cleared. */
  last(name: string) {
    return this.find(name)?.last;
  }

  remember(name: string, last: DraftLine[] | undefined) {
    this.all.update((all) =>
      all.map((guest) => (same(guest.name, name) ? { ...guest, last } : guest)),
    );
  }

  private find(name: string) {
    return this.all().find((guest) => same(guest.name, name.trim()));
  }
}
