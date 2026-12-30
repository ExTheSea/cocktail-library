import { computed, inject, Injectable, signal } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { Draft, DraftLine, Order, OrderGroup, OrderStatus, Ticket } from '../models/order';
import { GuestService } from './guest.service';
import { storedSignal } from './stored-signal';

const EMPTY_DRAFT: Draft = { guest: '', lines: [] };
const UNDO_MS = 7000;

const newId = () => Math.random().toString(36).slice(2, 11);

/** Orders without a guest are called "Order 3". */
export const isNamed = (guest: string) => !/^Order \d+$/.test(guest);

/**
 * Groups identical drinks, keeping the order they came in. Drinks with different notes are kept
 * apart unless `byNote` is false.
 */
export function groupOrders(orders: Order[], byNote = true): OrderGroup[] {
  const groups = new Map<string, OrderGroup>();
  for (const order of orders) {
    const note = byNote ? order.note : '';
    const key = `${order.cocktailId}|${note.toLowerCase()}`;
    const group = groups.get(key);
    if (group) {
      group.orders.push(order);
    } else {
      groups.set(key, { key, cocktailId: order.cocktailId, note, orders: [order] });
    }
  }
  return [...groups.values()];
}

const toLines = (orders: Order[]): DraftLine[] =>
  groupOrders(orders).map(({ cocktailId, note, orders: { length: quantity } }) => ({
    cocktailId,
    quantity,
    note,
  }));

/** One ticket per guest: whoever ordered twice gets everything together. */
export function mergeByGuest(tickets: Ticket[]): Ticket[] {
  const merged = new Map<string, Ticket>();
  for (const ticket of tickets) {
    const first = merged.get(ticket.guest);
    merged.set(
      ticket.guest,
      first ? { ...first, orders: [...first.orders, ...ticket.orders] } : ticket,
    );
  }
  return [...merged.values()];
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private i18n = inject(I18n);
  private guests = inject(GuestService);

  readonly orders = storedSignal<Order[]>('cocktail-library.orders', [], (value) =>
    Array.isArray(value),
  );
  readonly draft = storedSignal<Draft>('cocktail-library.draft', EMPTY_DRAFT, (value) =>
    Array.isArray((value as Draft | null)?.lines),
  );

  /** The last change, for as long as it can be undone. */
  readonly lastChange = signal<{ message: string; undo: () => void } | null>(null);
  private undoTimer?: ReturnType<typeof setTimeout>;

  readonly waiting = computed(() => this.orders().filter((o) => o.status === 'waiting'));
  readonly ready = computed(() => this.orders().filter((o) => o.status === 'ready'));
  readonly draftCount = computed(() =>
    this.draft().lines.reduce((sum, line) => sum + line.quantity, 0),
  );

  readonly tickets = computed(() => {
    const tickets = new Map<string, Ticket>();
    for (const order of this.orders()) {
      const ticket = tickets.get(order.ticketId);
      if (ticket) {
        ticket.orders.push(order);
      } else {
        const { ticketId: id, guest, createdAt } = order;
        tickets.set(id, { id, guest, createdAt, orders: [order] });
      }
    }
    return [...tickets.values()];
  });

  /** Guests who have ordered and not got everything yet. */
  readonly guestsWithOpenOrders = computed(
    () => new Set([...this.waiting(), ...this.ready()].map((order) => order.guest)),
  );

  quantityInDraft(cocktailId: string) {
    return this.draft()
      .lines.filter((line) => line.cocktailId === cocktailId)
      .reduce((sum, line) => sum + line.quantity, 0);
  }

  /**
   * Adds or takes away a drink made by the recipe. One with a note has its own line, which is only
   * reduced here when there is no other.
   */
  changeDraft(cocktailId: string, by: number) {
    const { lines } = this.draft();
    const plain = lines.findIndex((line) => line.cocktailId === cocktailId && !line.note.trim());
    const last = lines.map((line) => line.cocktailId).lastIndexOf(cocktailId);
    if (plain >= 0 || (by < 0 && last >= 0)) {
      this.changeDraftLine(plain >= 0 ? plain : last, by);
    } else if (by > 0) {
      this.insertDraftLine(last < 0 ? lines.length : last + 1, cocktailId, by);
    }
  }

  /** Changes the quantity of one line; at zero it is removed. */
  changeDraftLine(index: number, by: number) {
    this.dismissUndo(); // It would cover the button that sends the order.
    this.updateLines((lines) =>
      lines
        .map((line, i) => (i === index ? { ...line, quantity: line.quantity + by } : line))
        .filter((line) => line.quantity > 0),
    );
  }

  /** Takes one drink out of a line, to give it a note of its own in the line below. */
  splitDraftLine(index: number) {
    const { cocktailId } = this.draft().lines[index];
    this.changeDraftLine(index, -1);
    this.insertDraftLine(index + 1, cocktailId, 1);
  }

  setDraftNote(index: number, note: string) {
    this.updateLines((lines) => lines.map((line, i) => (i === index ? { ...line, note } : line)));
  }

  private insertDraftLine(index: number, cocktailId: string, quantity: number) {
    this.dismissUndo();
    this.updateLines((lines) => [
      ...lines.slice(0, index),
      { cocktailId, quantity, note: '' },
      ...lines.slice(index),
    ]);
  }

  private updateLines(change: (lines: DraftLine[]) => DraftLine[]) {
    this.draft.update((draft) => ({ ...draft, lines: change(draft.lines) }));
  }

  /** Adds a drink for this guest, or for nobody in particular (''). An unfinished order for anybody else goes to the bar first. */
  addFor(guest: string, cocktailId: string) {
    if (this.draft().guest !== guest) {
      this.sendDraft();
      this.setDraftGuest(guest);
    }
    this.changeDraft(cocktailId, 1);
  }

  repeatLast(guest: string) {
    const lines = this.guests.last(guest);
    if (!lines) return;
    this.dismissUndo();
    this.draft.set({ guest, lines });
  }

  setDraftGuest(guest: string) {
    this.dismissUndo(); // It would bring back the order sent before.
    this.draft.update((draft) => ({ ...draft, guest }));
  }

  sendDraft() {
    const sent = this.draft();
    if (!sent.lines.length) return;
    this.draft.set(EMPTY_DRAFT);
    this.place(sent, () => this.draft.set(sent));
  }

  /** Sends one drink straight to the bar and leaves the order being taken alone. */
  orderNow(guest: string, cocktailId: string, note = '') {
    this.place({ guest, lines: [{ cocktailId, quantity: 1, note }] });
  }

  private place({ guest, lines }: Draft, onUndo?: () => void) {
    const name = this.guests.arrive(guest);
    const lastBefore = this.guests.last(name);
    const ticketId = newId();
    const shared = {
      ticketId,
      guest: name || this.nextOrderName(),
      status: 'waiting' as const,
      createdAt: Date.now(),
    };
    const orders = lines.flatMap((line) =>
      Array.from({ length: line.quantity }, () => ({
        ...shared,
        id: newId(),
        cocktailId: line.cocktailId,
        note: line.note.trim(),
      })),
    );
    this.orders.update((all) => [...all, ...orders]);
    if (name) this.guests.remember(name, toLines(orders));

    const who = this.i18n.guest(shared.guest);
    this.announce(this.i18n.t().change.sent(who, this.describe(orders)), () => {
      this.orders.update((all) => all.filter((order) => order.ticketId !== ticketId));
      if (name) this.guests.remember(name, lastBefore);
      onUndo?.();
    });
  }

  /** Says who an order is for after it was sent; an empty name takes the guest off again. */
  assign(ticket: Ticket, name: string) {
    const known = this.guests.arrive(name);
    const guest = known || (isNamed(ticket.guest) ? this.nextOrderName() : ticket.guest);
    if (guest === ticket.guest) return;
    this.dismissUndo(); // It would bring back the old name.
    // A merged ticket shows several orders, and perhaps only some of their drinks.
    const ids = new Set(ticket.orders.map((order) => order.ticketId));
    this.orders.update((all) =>
      all.map((order) => (ids.has(order.ticketId) ? { ...order, guest } : order)),
    );
    if (known) {
      const latest = this.orders().filter((o) => o.ticketId === ticket.orders.at(-1)?.ticketId);
      this.guests.remember(known, toLines(latest));
    }
  }

  setStatus(orders: Order[], status: OrderStatus) {
    const message = this.i18n.t().change[status](this.describe(orders));
    this.change(orders, message, (order) => ({ ...order, status }));
  }

  cancel(orders: Order[]) {
    this.change(orders, this.i18n.t().change.cancelled(this.describe(orders)), () => null);
  }

  clearServed() {
    const served = this.orders().filter((o) => o.status === 'served');
    this.change(served, this.i18n.t().change.servedCleared, () => null);
  }

  undo() {
    this.lastChange()?.undo();
    this.dismissUndo();
  }

  dismissUndo() {
    clearTimeout(this.undoTimer);
    this.lastChange.set(null);
  }

  /** Applies a change to the given drinks only, so undo leaves everything else alone. */
  private change(targets: Order[], message: string, apply: (order: Order) => Order | null) {
    const before = new Map(targets.map((order) => [order.id, order]));
    this.orders.update((all) =>
      all.flatMap((order) => (before.has(order.id) ? (apply(order) ?? []) : order)),
    );

    this.announce(message, () =>
      this.orders.update((all) => {
        const kept = all.map((order) => before.get(order.id) ?? order);
        const present = new Set(all.map((order) => order.id));
        const removed = targets.filter((order) => !present.has(order.id));
        return [...kept, ...removed].sort((a, b) => a.createdAt - b.createdAt);
      }),
    );
  }

  /** Says what just happened and offers to undo it for a while. */
  private announce(message: string, undo: () => void) {
    clearTimeout(this.undoTimer);
    this.lastChange.set({ message, undo });
    this.undoTimer = setTimeout(() => this.lastChange.set(null), UNDO_MS);
  }

  private describe(orders: Order[]) {
    const names = new Set(orders.map((order) => order.cocktailId));
    return names.size === 1
      ? `${orders.length} ${this.i18n.cocktailName(orders[0].cocktailId)}`
      : this.i18n.t().drinks(orders.length);
  }

  /** Stored in English; `I18n.guest` translates it for display. */
  private nextOrderName() {
    const numbers = this.orders().map((o) => Number(/^Order (\d+)$/.exec(o.guest)?.[1] ?? 0));
    return `Order ${Math.max(0, ...numbers) + 1}`;
  }
}
