import {NgModule} from '@angular/core';
import {CampaignTabsComponent} from './campaign-tabs.component';
import {BaseModule, PipesModule} from '../../../../../shared/modules';
import {DetailsTabComponent} from './details-tab';
import {AffiliateLinkTabComponent} from './affiliate-link-tab';
import {CreativesTabComponent} from './creatives-tab';
import {CustomCreativesTabComponent} from './custom-creatives-tab';
import {ProductFeedTabComponent} from './product-feed-tab';
import {DetailsTabModule} from './details-tab/details-tab.module';
import {AffiliateLinkTabModule} from './affiliate-link-tab/affiliate-link-tab.module';
import {CreativesTabModule} from './creatives-tab/creatives-tab.module';
import {CustomCreativesTabModule} from './custom-creatives-tab/custom-creatives-tab.module';
import {ProductFeedTabModule} from './product-feed-tab/product-feed-tab.module';
import {NgxLoadingModule} from "ngx-loading";
import {MatTabsModule} from "@angular/material/tabs";
import {DirectivesModule} from "../../../../../shared/modules/directives.module";
import {
    ProductFeedDetailModalComponent
} from "./product-feed-tab/product-feed-detail-modal/product-feed-detail-modal.component";
import { MatDialogModule } from "@angular/material/dialog";
import { ClipModule } from "ng2-clip";

@NgModule({
    imports: [
        AffiliateLinkTabModule,
        BaseModule,
        CreativesTabModule,
        CustomCreativesTabModule,
        DetailsTabModule,
        PipesModule,
        ProductFeedTabModule,
        NgxLoadingModule,
        MatTabsModule,
        DirectivesModule,
        MatDialogModule,
        ClipModule,
    ],
    declarations: [CampaignTabsComponent, ProductFeedDetailModalComponent],
    exports: [CampaignTabsComponent],
    entryComponents: [
        AffiliateLinkTabComponent,
        CreativesTabComponent,
        CustomCreativesTabComponent,
        DetailsTabComponent,
        ProductFeedTabComponent,
        ProductFeedDetailModalComponent
    ]
})

export class CampaignTabsModule {
}
