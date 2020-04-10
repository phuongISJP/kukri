import { NgModule } from '@angular/core';
import { ProductComponent } from './product.component';
import { BaseModule } from '../shared/modules';
import { ProductService, ApiService } from '../shared/services';

@NgModule( {
    providers: [ ProductService, ApiService ],
    imports: [
        BaseModule
    ],
    declarations: [ProductComponent],
    exports: [ProductComponent]
})

export class ProductModule { }