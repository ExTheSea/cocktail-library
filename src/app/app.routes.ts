import { Routes } from '@angular/router';
import { hostOnly } from './services/guest-view.service';
import { BartenderView } from './views/bartender/bartender-view';
import { BrowseView } from './views/browse/browse-view';
import { CocktailDetail } from './views/cocktail-detail/cocktail-detail';
import { ShoppingView } from './views/shopping/shopping-view';
import { WaiterView } from './views/waiter/waiter-view';

export const routes: Routes = [
  { path: '', component: BrowseView, data: { reuse: true } },
  { path: 'cocktail/:id', component: CocktailDetail },
  { path: 'waiter', component: WaiterView, canActivate: [hostOnly] },
  { path: 'bar', component: BartenderView, canActivate: [hostOnly] },
  { path: 'shop', component: ShoppingView, canActivate: [hostOnly], data: { reuse: true } },
  { path: '**', redirectTo: '' },
];
