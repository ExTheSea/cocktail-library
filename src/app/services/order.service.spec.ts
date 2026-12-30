import { TestBed } from '@angular/core/testing';
import { GuestService } from './guest.service';
import { groupOrders, mergeByGuest, OrderService } from './order.service';

describe('OrderService', () => {
  let service: OrderService;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(OrderService);
  });

  function order(...ids: string[]) {
    for (const id of ids) service.changeDraft(id, 1);
    service.sendDraft();
  }

  it('turns a draft into one order per drink and empties it', () => {
    order('1', '1', '3');

    expect(service.waiting().map((o) => o.cocktailId)).toEqual(['1', '1', '3']);
    expect(service.tickets().map((t) => t.guest)).toEqual(['Order 1']);
    expect(service.draftCount()).toBe(0);
  });

  it('keeps the queue in arrival order', () => {
    order('3');
    order('1');

    expect(service.waiting().map((o) => o.cocktailId)).toEqual(['3', '1']);
  });

  it('undoes a cancellation', () => {
    order('1', '3');

    service.cancel([service.orders()[0]]);
    expect(service.orders()).toHaveLength(1);

    service.undo();
    expect(service.orders()).toHaveLength(2);
  });

  it('assigns a sent order to a guest, and only that order', () => {
    order('1', '3');
    order('1');

    service.assign(service.tickets()[0], ' Anna ');
    expect(service.orders().map((o) => o.guest)).toEqual(['Anna', 'Anna', 'Order 2']);
    expect(
      TestBed.inject(GuestService)
        .here()
        .map((g) => g.name),
    ).toEqual(['Anna']);

    service.assign(service.tickets()[0], '');
    expect(service.tickets().map((t) => t.guest)).toEqual(['Order 3', 'Order 2']);
  });

  it('keeps an unnamed order as it is when no name is given', () => {
    order('1');

    service.assign(service.tickets()[0], ' ');
    expect(service.tickets()[0].guest).toBe('Order 1');
  });

  it('does not lose a name to undoing an earlier change', () => {
    order('1');
    service.setStatus(service.orders(), 'ready');

    service.assign(service.tickets()[0], 'Anna');
    service.undo();
    expect(service.tickets()[0].guest).toBe('Anna');
  });

  function orderFor(guest: string, ...ids: string[]) {
    service.setDraftGuest(guest);
    order(...ids);
  }

  it('takes a sent order back into the draft', () => {
    orderFor('Anna', '1', '3');

    service.undo();
    expect(service.orders()).toEqual([]);
    expect(service.draft().guest).toBe('Anna');
    expect(service.draftCount()).toBe(2);
  });

  it("does not mix a drink into someone else's unfinished order", () => {
    service.addFor('Anna', '1');
    service.addFor('Anna', '1');
    service.addFor('Ben', '6');

    expect(service.waiting().map((o) => [o.guest, o.cocktailId])).toEqual([
      ['Anna', '1'],
      ['Anna', '1'],
    ]);
    expect(service.draft()).toEqual({
      guest: 'Ben',
      lines: [{ cocktailId: '6', quantity: 1, note: '' }],
    });
  });

  it('orders directly without touching the order being taken', () => {
    service.setDraftGuest('Anna');
    service.changeDraft('1', 2);
    const draft = service.draft();

    service.orderNow('Ben', '6', ' no ice ');
    expect(service.waiting().map((o) => [o.guest, o.cocktailId, o.note])).toEqual([
      ['Ben', '6', 'no ice'],
    ]);
    expect(service.draft()).toEqual(draft);

    service.undo();
    expect(service.orders()).toEqual([]);
    expect(service.draft()).toEqual(draft);
  });

  it('keeps the same drink with different notes apart', () => {
    service.setDraftGuest('Anna');
    service.changeDraft('1', 1);
    service.setDraftNote(0, 'less sugar');
    service.changeDraft('3', 1);
    service.changeDraft('1', 2); // Tapped again: made by the recipe.
    service.splitDraftLine(1);
    service.setDraftNote(2, 'no mint');

    const lines = [
      { cocktailId: '1', quantity: 1, note: 'less sugar' },
      { cocktailId: '1', quantity: 1, note: '' },
      { cocktailId: '1', quantity: 1, note: 'no mint' },
      { cocktailId: '3', quantity: 1, note: '' },
    ];
    expect(service.draft().lines).toEqual(lines);
    expect(service.quantityInDraft('1')).toBe(3);

    service.sendDraft();
    expect(service.waiting().map((o) => o.note)).toEqual(['less sugar', '', 'no mint', '']);
    service.repeatLast('Anna');
    expect(service.draft().lines).toEqual(lines);

    // Taking away starts with the one without a note.
    service.changeDraft('1', -1);
    service.changeDraft('1', -1);
    expect(service.draft().lines.map((line) => line.note)).toEqual(['less sugar', '']);
  });

  it('remembers a split line as one when no other note was typed', () => {
    service.setDraftGuest('Anna');
    service.changeDraft('1', 2);
    service.splitDraftLine(0);
    service.sendDraft();

    service.repeatLast('Anna');
    expect(service.draft().lines).toEqual([{ cocktailId: '1', quantity: 2, note: '' }]);
  });

  it('adds drinks without a name', () => {
    service.addFor('', '1');
    service.addFor('', '3');
    expect(service.draftCount()).toBe(2);

    service.sendDraft();
    expect(service.tickets().map((t) => t.guest)).toEqual(['Order 1']);
    expect(TestBed.inject(GuestService).all()).toEqual([]);
  });

  it('repeats the last order, also after served orders were cleared', () => {
    service.changeDraft('1', 2);
    service.setDraftNote(0, 'less sugar');
    service.setDraftGuest('Anna');
    service.sendDraft();
    service.setStatus(service.orders(), 'served');
    service.clearServed();

    service.repeatLast('Anna');
    expect(service.draft()).toEqual({
      guest: 'Anna',
      lines: [{ cocktailId: '1', quantity: 2, note: 'less sugar' }],
    });
  });

  it('puts two orders of one guest together, and renames both', () => {
    orderFor('Anna', '1');
    orderFor('Tom', '3');
    orderFor('anna', '6');

    const merged = mergeByGuest(service.tickets());
    expect(merged.map((t) => [t.guest, t.orders.length])).toEqual([
      ['Anna', 2],
      ['Tom', 1],
    ]);

    service.assign(merged[0], 'Eva');
    expect(service.orders().map((o) => o.guest)).toEqual(['Eva', 'Tom', 'Eva']);
  });

  it('can group a drink across different notes', () => {
    orderFor('Anna', '1');
    orderFor('Lisa', '3');
    service.changeDraft('1', 1);
    service.setDraftNote(0, 'less sugar');
    service.sendDraft();

    expect(groupOrders(service.waiting())).toHaveLength(3);
    expect(groupOrders(service.waiting(), false).map((g) => g.orders.length)).toEqual([2, 1]);
  });
});
