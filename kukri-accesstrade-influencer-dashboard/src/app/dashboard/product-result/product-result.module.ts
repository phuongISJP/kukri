import { NgModule } from '@angular/core';
import { BaseModule, PipesModule } from '../../shared/modules';
import { FormsModule } from '@angular/forms';
import { ProductResultComponent } from './product-result.component'


@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule
    ],
    declarations: [ProductResultComponent],
    exports: [ProductResultComponent]
} )
export class ProductResultModule { }
