import { Routes } from '@angular/router';
import { ProductListComponent } from '@features/products/pages/product-list/product-list.component';

import { ProductDetailComponent } from '@/features/products/pages/product-detail/product-detail.component';

export const routes: Routes = [
  {
    path: 'products',
    children: [
      { path: '', component: ProductListComponent },
      { path: ':id', component: ProductDetailComponent },
    ],
  },
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: '**', redirectTo: 'products' },
];
