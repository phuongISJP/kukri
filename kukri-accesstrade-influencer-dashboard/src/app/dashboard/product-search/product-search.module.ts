import { NgModule } from '@angular/core';
import { ProductSearchComponent } from './product-search.component';
import { BaseModule } from '../../shared/modules';
import { FormsModule } from '@angular/forms';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule
    ],
    declarations: [ProductSearchComponent],
    exports: [ProductSearchComponent]
})

export class ProductSearchModule { }