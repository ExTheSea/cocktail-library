import { TestBed } from '@angular/core/testing';
import { GuestService } from './guest.service';

describe('GuestService', () => {
  let service: GuestService;
  const here = () => service.here().map((guest) => guest.name);

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(GuestService);
  });

  it('adds several names at once, without blanks or doubles', () => {
    service.add('Anna, Tom,, anna\n Lisa ');
    expect(here()).toEqual(['Anna', 'Tom', 'Lisa']);
  });

  it('keeps the names for the next evening', () => {
    service.add('Anna, Tom');
    service.allLeave();
    expect(here()).toEqual([]);

    expect(service.arrive('tom')).toBe('Tom');
    expect(here()).toEqual(['Tom']);
    expect(service.away().map((guest) => guest.name)).toEqual(['Anna']);
  });
});
