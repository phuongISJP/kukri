import { Routes } from '@angular/router';
import { ProductComponent } from './product/product.component';
import { ProductRoutes } from './product/product.routes';

export const routes: Routes = [
    { path: '', redirectTo: 'product', pathMatch: 'full' },
    ...ProductRoutes
];