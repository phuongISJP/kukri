import { NgNavigatorShareService } from 'ng-navigator-share';
import { ClipModule } from 'ng2-clip';
import { PipesModule } from '../../../../shared/modules';
import { NgModule } from '@angular/core';
import { CampaignsDetailsComponent } from './campaigns-details.component';
import { FormsModule } from '@angular/forms';
import { AffiliationLinkUrlsModule, BaseModule, CampaignsSearchModule, SearchCheckboxModule } from 'src/app/shared/modules';
import { MatExpansionModule } from '@angular/material';
import { CampaignService } from 'src/app/shared/services';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { CampaignTabsComponent, ProductFeedTabModule } from './campaign-tabs';
import { SimilarCategoryCampaignsComponent } from './similar-category-campaigns';
import { SimilarCategoryCampaignsModule } from './similar-category-campaigns/similar-category-campaigns.module';
import { CreativeDetailsComponent } from './creative-details';
import { CreativeDetailsModule } from './creative-details/creative-details.module';
import { NgxLoadingModule } from 'ngx-loading';
import { CampaignTabsModule } from './campaign-tabs';
import { UpsizedRewardListModule } from './upsized-reward-list/upsized-reward-list.module';

@NgModule({
    declarations: [CampaignsDetailsComponent],
    entryComponents: [
        CampaignTabsComponent,
        SimilarCategoryCampaignsComponent,
        CreativeDetailsComponent,
    ],
    exports: [CampaignsDetailsComponent],
    imports: [
        BaseModule,
        FormsModule,
        MatExpansionModule,
        PipesModule,
        ClipModule,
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
    ],
    providers: [CampaignService, NgNavigatorShareService],
})
export class CampaignsDetailsModule { }
