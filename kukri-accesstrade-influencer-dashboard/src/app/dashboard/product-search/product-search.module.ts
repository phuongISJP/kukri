import { NgModule } from '@angular/core';
import { ProductSearchComponent } from './product-search.component';
import { BaseModule } from '../../shared/modules';
import { FormsModule } from '@angular/forms';
import { ProductResultModule } from '../product-result/product-result.module';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        ProductResultModule
    ],
    declarations: [ProductSearchComponent],
    exports: [ProductSearchComponent]
})

export class ProductSearchModule { }