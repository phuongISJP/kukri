import { NgModule } from '@angular/core';
import { ProductComponent } from './product.component';
import { BaseModule } from '../shared/modules';
import { ProductService, ApiService } from '../shared/services';
import { LoaderComponent } from '../shared/components';

@NgModule( {
    providers: [ ProductService, ApiService ],
    imports: [
        BaseModule
    ],
    declarations: [ProductComponent, LoaderComponent],
    exports: [ProductComponent]
})

export class ProductModule { }