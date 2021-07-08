import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductFeedComponent } from "./product-feed.component";
import { RulesSettingModule } from "./rules-setting/rules-setting.module";
import { BaseModule } from "../../shared/modules/base.module";

@NgModule( {
    imports: [
        BaseModule,
        CommonModule,
        RulesSettingModule
    ],
    declarations: [
        ProductFeedComponent
    ],
    exports: [ProductFeedComponent]
} )
export class ProductFeedModule { }
