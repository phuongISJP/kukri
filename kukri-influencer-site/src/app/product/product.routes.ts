import { Routes } from '@angular/router';
import { ProductComponent } from './product.component';

export const ProductRoutes: Routes = [
    {
        path: 'product',
        component: ProductComponent,
        pathMatch: 'full'
    }
];
