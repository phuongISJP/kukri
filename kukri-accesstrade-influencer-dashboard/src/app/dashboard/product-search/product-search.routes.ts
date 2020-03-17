import { Routes } from '@angular/router';
import { ProductSearchComponent } from './product-search.component';
import { ProductResultRoutes } from '../product-result/product-result.routes'

export const ProductSearchRoutes: Routes = [
    {
        path: 'product-search',
        component: ProductSearchComponent,
        pathMatch: 'full'
    }
];
