import { Routes } from '@angular/router';
import { BartenderView } from './views/bartender/bartender-view';
import { BrowseView } from './views/browse/browse-view';
import { CocktailDetail } from './views/cocktail-detail/cocktail-detail';
import { ShoppingView } from './views/shopping/shopping-view';
import { WaiterView } from './views/waiter/waiter-view';

export const routes: Routes = [
  { path: '', component: BrowseView, data: { reuse: true } },
  { path: 'cocktail/:id', component: CocktailDetail },
  { path: 'waiter', component: WaiterView },
  { path: 'bar', component: BartenderView },
  { path: 'shop', component: ShoppingView, data: { reuse: true } },
  { path: '**', redirectTo: '' },
];
