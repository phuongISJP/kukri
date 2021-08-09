import { Routes } from '@angular/router';
import { ProductComponent } from './product.component';

export const ProductRoutes: Routes = [
    {
        path: 'details/:productId',
        component: ProductComponent,
        pathMatch: 'full'
    }
];
