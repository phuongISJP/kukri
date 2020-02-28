import { Routes } from '@angular/router';
import { ProductSearchComponent } from './product-search.component';

export const ProductSearchRoutes: Routes = [
    {
        path: 'product-search',
        component: ProductSearchComponent,
        pathMatch: 'full'
    }
];
