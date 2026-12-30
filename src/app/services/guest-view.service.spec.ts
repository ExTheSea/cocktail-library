import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { routes } from '../app.routes';
import { GuestViewService } from './guest-view.service';

describe('guest view', () => {
  let router: Router;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    router = TestBed.inject(Router);
  });

  it.each(['/waiter', '/bar', '/shop'])('keeps guests out of %s', async (url) => {
    TestBed.inject(GuestViewService).on.set(true);
    await router.navigateByUrl(url);
    expect(router.url).toBe('/');

    TestBed.inject(GuestViewService).on.set(false);
    await router.navigateByUrl(url);
    expect(router.url).toBe(url);
  });

  it('lets guests open a drink', async () => {
    TestBed.inject(GuestViewService).on.set(true);
    await router.navigateByUrl('/cocktail/1');
    expect(router.url).toBe('/cocktail/1');
  });
});
