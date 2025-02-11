import {NgModule} from '@angular/core';
import {ProductFeedTabComponent} from "./product-feed-tab.component";
import {BaseModule} from "../../../../../../shared/modules";
import {NgxLoadingModule} from "ngx-loading";

@NgModule( {
    imports: [
        BaseModule,
        NgxLoadingModule,
    ],
    declarations: [ProductFeedTabComponent],
    exports: [ProductFeedTabComponent],
})

export class ProductFeedTabModule { }
