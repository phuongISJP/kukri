import { NgModule } from '@angular/core';
import { ProductSearchComponent } from './product-search.component';
import { BaseModule } from '../../shared/modules';
import { FormsModule } from '@angular/forms';
import { ResultPageModule } from '../result-page/result-page.module';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        ResultPageModule
    ],
    declarations: [ProductSearchComponent],
    exports: [ProductSearchComponent]
})

export class ProductSearchModule { }