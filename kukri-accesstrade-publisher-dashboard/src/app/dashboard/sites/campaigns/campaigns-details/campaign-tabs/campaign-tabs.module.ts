import { NgModule } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';

import { CampaignTabsComponent } from './campaign-tabs.component';
import { BaseModule, PipesModule } from '../../../../../shared/modules';
import { DetailsTabComponent } from './details-tab/details-tab.component';
import { AffiliateLinkTabComponent } from './affiliate-link-tab/affiliate-link-tab.component';
import { CreativesTabComponent } from './creatives-tab/creatives-tab.component';
import { CustomCreativesTabComponent } from './custom-creatives-tab/custom-creatives-tab.component';
import { ProductFeedTabComponent } from './product-feed-tab/product-feed-tab.component';
import { DetailsTabModule } from './details-tab/details-tab.module';
import { AffiliateLinkTabModule } from './affiliate-link-tab/affiliate-link-tab.module';
import { CreativesTabModule } from './creatives-tab/creatives-tab.module';
import { CustomCreativesTabModule } from './custom-creatives-tab/custom-creatives-tab.module';
import { ProductFeedTabModule } from './product-feed-tab/product-feed-tab.module';
import { NgxLoadingModule } from "ngx-loading";

@NgModule({
    imports: [
        AffiliateLinkTabModule,
        BaseModule,
        CreativesTabModule,
        CustomCreativesTabModule,
        DetailsTabModule,
        MatTabsModule,
        PipesModule,
        ProductFeedTabModule,
        NgxLoadingModule
    ],
    declarations: [CampaignTabsComponent],
    exports: [CampaignTabsComponent, MatTabsModule],
    entryComponents: [
        AffiliateLinkTabComponent,
        CreativesTabComponent,
        CustomCreativesTabComponent,
        DetailsTabComponent,
        ProductFeedTabComponent
    ]
})

export class CampaignTabsModule { }