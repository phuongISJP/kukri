import { NgModule } from '@angular/core';
import { CampaignTabsComponent } from './campaign-tabs.component';
import { BaseModule, DirectivesModule, PipesModule } from '../../../../../shared/modules';
import { ProductFeedTabModule } from './product-feed-tab';
import { DetailsTabModule } from './details-tab/details-tab.module';
import { AffiliateLinkTabModule } from './affiliate-link-tab/affiliate-link-tab.module';
import { CreativesTabModule } from './creatives-tab/creatives-tab.module';
import {
    CustomCreativesTabModule
} from './custom-creatives-tab/custom-creatives-tab.module';
import { NgxLoadingModule } from 'ngx-loading';
import { MatTabsModule } from '@angular/material/tabs';
import {
    ProductFeedDetailModalComponent
} from './product-feed-tab/product-feed-detail-modal/product-feed-detail-modal.component';
import { MatDialogModule } from '@angular/material/dialog';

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
    ],
    declarations: [CampaignTabsComponent, ProductFeedDetailModalComponent],
    exports: [CampaignTabsComponent]
})

export class CampaignTabsModule {
}
