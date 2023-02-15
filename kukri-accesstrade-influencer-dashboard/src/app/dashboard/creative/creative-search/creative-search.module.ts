import { NgModule } from '@angular/core';
import { CreativeSearchComponent } from './creative-search.component';
import {AffiliateLinksPanelModule, BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { ECommerceCreativeResultComponent } from './creative-result/e-commerce-creative-result.component';
import { CreativeSingleItemComponent } from './creative-single-item/creative-single-item.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        AffiliateLinksPanelModule,
    ],
    declarations: [CreativeSearchComponent, ECommerceCreativeResultComponent, CreativeSingleItemComponent],
    exports: [CreativeSearchComponent]
})

export class CreativeSearchModule { }