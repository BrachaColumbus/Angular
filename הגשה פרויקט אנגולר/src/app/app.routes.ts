import { Routes } from '@angular/router';
import { About } from './components/about/about';
import { Products } from './components/products/products';
import { Cart } from './components/cart/cart';
import { UserHistory } from './components/user-history/user-history';
import { Checkout } from './components/checkout/checkout'; 
export const routes: Routes = [
  { path: 'about', component: About },
  { path: 'products', component: Products },
  { path: 'cart', component: Cart },
  { path: 'history', component: UserHistory },
  { path: 'checkout', component: Checkout },
  { path: '', redirectTo: 'about', pathMatch: 'full' },

];