import { NgModule } from '@angular/core';
import { ProductComponent } from './product.component';
import { BaseModule } from '../../shared/modules';

@NgModule( {
    imports: [
        BaseModule
    ],
    declarations: [ProductComponent],
    exports: [ProductComponent]
})

export class ProductModule { }