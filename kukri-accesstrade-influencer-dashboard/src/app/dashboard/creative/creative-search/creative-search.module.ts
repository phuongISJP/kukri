import { NgModule } from '@angular/core';
import { CreativeSearchComponent } from './creative-search.component';
import { BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { ECommerceCreativeResultComponent } from './creative-result/e-commerce-creative-result.component';


@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
    ],
    declarations: [CreativeSearchComponent, ECommerceCreativeResultComponent],
    exports: [CreativeSearchComponent]
})

export class CreativeSearchModule { }