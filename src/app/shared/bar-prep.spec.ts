import { TestBed } from '@angular/core/testing';
import { groupOrders, OrderService } from '../services/order.service';
import { BarPrep } from './bar-prep';

describe('BarPrep', () => {
  it('adds up glasses, garnishes and ingredients of all open drinks', () => {
    localStorage.clear();
    const service = TestBed.inject(OrderService);
    // Two Mojitos (one with a note), a Daiquiri and a Cosmopolitan.
    service.changeDraft('1', 1);
    service.setDraftNote('1', 'less sugar');
    service.sendDraft();
    for (const id of ['1', '10', '3']) service.changeDraft(id, 1);
    service.sendDraft();

    const fixture = TestBed.createComponent(BarPrep);
    fixture.componentRef.setInput('batches', groupOrders(service.waiting(), false));
    fixture.detectChanges();
    const rows = [...(fixture.nativeElement as HTMLElement).querySelectorAll('li')].map((li) =>
      li.textContent.replace(/\s+/g, ' ').trim(),
    );

    expect(rows).toContain('2 Highball');
    expect(rows).toContain('1 Martini');
    expect(rows).toContain('2 × Mint sprig');
    expect(rows).toContain('Mint Leaves 12 leaves');
    // 2 × 3 cl, plus what the recipes of the other two say.
    expect(rows.filter((row) => row.startsWith('Lime Juice'))).toHaveLength(1);
    expect(rows.some((row) => row.startsWith('White Rum'))).toBe(true);
  });
});
