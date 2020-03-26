import { NgModule } from '@angular/core';
import { BaseModule } from '../../shared/modules';
import { FormsModule } from '@angular/forms';
import { ProductResultComponent } from './product-result.component'
import { InfiniteScrollModule } from 'ngx-infinite-scroll';


@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        InfiniteScrollModule
    ],
    declarations: [ProductResultComponent],
    exports: [ProductResultComponent]
} )
export class ProductResultModule { }
