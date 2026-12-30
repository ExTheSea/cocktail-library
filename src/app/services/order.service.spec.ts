import { TestBed } from '@angular/core/testing';
import { OrderService } from './order.service';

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
    expect(service.recentGuests()).toEqual(['Anna']);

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
});
