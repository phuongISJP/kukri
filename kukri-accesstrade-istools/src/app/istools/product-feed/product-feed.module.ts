import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductFeedComponent } from "./product-feed.component";
import { RulesSettingModule } from "./rules-setting/rules-setting.module";
import { BaseModule } from "../../shared/modules/base.module";
import { ProductFeedListModule } from './product-feed-list/product-feed-list.module';
import { AddProductFeedModule } from './add-product-feed/add-product-feed.module';

@NgModule( {
    imports: [
        BaseModule,
        CommonModule,
        RulesSettingModule,
        ProductFeedListModule,
        AddProductFeedModule
    ],
    declarations: [
        ProductFeedComponent
    ],
    exports: [ProductFeedComponent]
} )
export class ProductFeedModule { }
