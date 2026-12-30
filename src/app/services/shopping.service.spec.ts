import { TestBed } from '@angular/core/testing';
import { ShoppingService } from './shopping.service';

describe('ShoppingService', () => {
  let service: ShoppingService;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(ShoppingService);
  });

  it('multiplies ingredients by the number of drinks', () => {
    service.change('1', 1);
    service.change('1', 1);

    expect(service.total()).toBe(2);
    expect(service.list()).toContainEqual({ name: 'White Rum', amount: 10, unit: 'cl' });
  });

  it('drops a drink that goes back to zero', () => {
    service.change('1', 1);
    service.change('1', -1);

    expect(service.total()).toBe(0);
    expect(service.list()).toEqual([]);
  });
});
