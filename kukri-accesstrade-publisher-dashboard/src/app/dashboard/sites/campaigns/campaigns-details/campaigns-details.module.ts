import { NgNavigatorShareService } from 'ng-navigator-share';
import { NgModule } from '@angular/core';
import { CampaignsDetailsComponent } from './campaigns-details.component';
import { FormsModule } from '@angular/forms';
import {
    AffiliationLinkUrlsModule, BaseModule, CampaignsSearchModule, PipesModule, ReferralCampaignLinkUrlsModule,
    SearchCheckboxModule,
} from 'src/app/shared/modules';
import { CampaignService } from 'src/app/shared/services';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import {
    SimilarCategoryCampaignsModule
} from './similar-category-campaigns/similar-category-campaigns.module';
import { CreativeDetailsModule } from './creative-details/creative-details.module';
import { NgxLoadingModule } from 'ngx-loading';
import { UpsizedRewardListModule } from './upsized-reward-list/upsized-reward-list.module';
import { CampaignTabsModule, ProductFeedTabModule } from './campaign-tabs';
import { DirectivesModule } from '../../../../shared/modules';
import { MatExpansionModule } from "@angular/material/expansion";

@NgModule({
    declarations: [CampaignsDetailsComponent],
    exports: [CampaignsDetailsComponent],
    imports: [
        BaseModule,
        FormsModule,
        MatExpansionModule,
        PipesModule,
        InfiniteScrollModule,
        SearchCheckboxModule,
        CampaignsSearchModule,
        CampaignTabsModule,
        SimilarCategoryCampaignsModule,
        CreativeDetailsModule,
        AffiliationLinkUrlsModule,
        UpsizedRewardListModule,
        ProductFeedTabModule,
        NgxLoadingModule,
        ReferralCampaignLinkUrlsModule,
        DirectivesModule,
    ],
    providers: [CampaignService, NgNavigatorShareService]
})
export class CampaignsDetailsModule { }
