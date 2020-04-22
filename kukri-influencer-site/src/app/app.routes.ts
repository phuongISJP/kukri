import { NgModule }             from '@angular/core';
import { RouterModule,Routes } from '@angular/router';
import { ProductComponent } from './product/product.component';
import { NotFoundComponent } from './shared/components';

const routes: Routes = [
     { path: '', component: ProductComponent, pathMatch: 'full' },
    { path: 'not-found', component: NotFoundComponent, pathMatch: 'full' }
];
@NgModule({
    imports: [ RouterModule.forRoot(routes) ],
    exports: [ RouterModule ]
  })
export class AppRoutingModule {} 