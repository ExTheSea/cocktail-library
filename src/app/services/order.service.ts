import { computed, inject, Injectable, signal } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { Draft, DraftLine, Order, OrderGroup, OrderStatus, Ticket } from '../models/order';
import { storedSignal } from './stored-signal';

const EMPTY_DRAFT: Draft = { guest: '', lines: [] };
const UNDO_MS = 7000;

const newId = () => Math.random().toString(36).slice(2, 11);

/** Orders without a guest are called "Order 3". */
export const isNamed = (guest: string) => !/^Order \d+$/.test(guest);

/** Groups identical drinks (same recipe, same note), keeping the order they came in. */
export function groupOrders(orders: Order[]): OrderGroup[] {
  const groups = new Map<string, OrderGroup>();
  for (const order of orders) {
    const key = `${order.cocktailId}|${order.note.toLowerCase()}`;
    const group = groups.get(key);
    if (group) {
      group.orders.push(order);
    } else {
      groups.set(key, { key, cocktailId: order.cocktailId, note: order.note, orders: [order] });
    }
  }
  return [...groups.values()];
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private i18n = inject(I18n);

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

  /** Guests who ordered before, most recent first. */
  readonly recentGuests = computed(() => {
    const names = this.tickets()
      .map((ticket) => ticket.guest)
      .filter(isNamed)
      .reverse();
    return [...new Set(names)].slice(0, 6);
  });

  quantityInDraft(cocktailId: string) {
    return this.draft().lines.find((line) => line.cocktailId === cocktailId)?.quantity ?? 0;
  }

  /** Adds or takes away drinks; a line that reaches zero is removed. */
  changeDraft(cocktailId: string, by: number) {
    this.dismissUndo(); // It would cover the button that sends the order.
    this.draft.update((draft) => {
      const exists = draft.lines.some((line) => line.cocktailId === cocktailId);
      const lines: DraftLine[] = exists
        ? draft.lines.map((line) =>
            line.cocktailId === cocktailId ? { ...line, quantity: line.quantity + by } : line,
          )
        : [...draft.lines, { cocktailId, quantity: by, note: '' }];
      return { ...draft, lines: lines.filter((line) => line.quantity > 0) };
    });
  }

  setDraftNote(cocktailId: string, note: string) {
    this.draft.update((draft) => ({
      ...draft,
      lines: draft.lines.map((line) => (line.cocktailId === cocktailId ? { ...line, note } : line)),
    }));
  }

  setDraftGuest(guest: string) {
    this.draft.update((draft) => ({ ...draft, guest }));
  }

  sendDraft() {
    const { guest, lines } = this.draft();
    if (!lines.length) return;

    const ticketId = newId();
    const shared = {
      ticketId,
      guest: guest.trim() || this.nextOrderName(),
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
    this.draft.set(EMPTY_DRAFT);
  }

  /** Says who an order is for after it was sent; an empty name takes the guest off again. */
  assign(ticket: Ticket, name: string) {
    const guest = name.trim() || (isNamed(ticket.guest) ? this.nextOrderName() : ticket.guest);
    if (guest === ticket.guest) return;
    this.dismissUndo(); // It would bring back the old name.
    this.orders.update((all) =>
      all.map((order) => (order.ticketId === ticket.id ? { ...order, guest } : order)),
    );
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

    clearTimeout(this.undoTimer);
    this.lastChange.set({
      message,
      undo: () =>
        this.orders.update((all) => {
          const kept = all.map((order) => before.get(order.id) ?? order);
          const present = new Set(all.map((order) => order.id));
          const removed = targets.filter((order) => !present.has(order.id));
          return [...kept, ...removed].sort((a, b) => a.createdAt - b.createdAt);
        }),
    });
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
