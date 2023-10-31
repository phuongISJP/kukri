import {NgModule} from '@angular/core';
import {ClipModule} from 'ng2-clip';
import {ProductFeedTabComponent} from "./product-feed-tab.component";
import {BaseModule} from "../../../../../../shared/modules";
import {NgxLoadingModule} from "ngx-loading";

@NgModule( {
    imports: [
        ClipModule,
        BaseModule,
        NgxLoadingModule,
    ],
    declarations: [ProductFeedTabComponent],
    exports: [ProductFeedTabComponent],
})

export class ProductFeedTabModule { }
