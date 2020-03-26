import { Routes } from '@angular/router';
import { ProductComponent } from './product/product.component';
import { NotFoundComponent } from './shared/components';

export const routes: Routes = [
    { path: '', component: ProductComponent, pathMatch: 'full' },
    { path: 'not-found', component: NotFoundComponent, pathMatch: 'full' }
];