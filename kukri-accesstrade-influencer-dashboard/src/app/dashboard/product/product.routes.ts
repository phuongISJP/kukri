import { Routes } from '@angular/router';
import { DetailComponent } from './detail/detail.component';
import { ProductComponent } from './product.component';

export const ProductRoutes: Routes = [
    {
        path: 'product',
        component: ProductComponent,
        children: [
            {
                path: 'detail',
                component: DetailComponent
            }
        ],
    }
];
