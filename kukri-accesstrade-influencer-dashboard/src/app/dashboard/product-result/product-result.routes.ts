import { Routes } from '@angular/router';
import { ProductResultComponent } from './product-result.component';

export const ProductResultRoutes: Routes = [
    {
        path: 'product-result',
        component: ProductResultComponent,
        pathMatch: 'full'
    }
];
