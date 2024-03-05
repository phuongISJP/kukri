import { NgNavigatorShareService } from 'ng-navigator-share';
import { ClipModule } from 'ng2-clip';
import { PipesModule } from '../../../../shared/modules/pipes.module';
import { NgModule } from '@angular/core';
import { CampaignsListingComponent } from './campaigns-listing.component';
import { FormsModule } from '@angular/forms';
import { BaseModule, SearchCheckboxModule, CampaignsSearchModule, AffiliationLinkUrlsModule } from 'src/app/shared/modules';
import { MatExpansionModule } from '@angular/material';
import { CampaignService } from 'src/app/shared/services';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { RecommendedCampaignsComponent } from './recommended-campaigns/recommended-campaigns.component';
import { AvailableCampaignsComponent } from './available-campaigns/available-campaigns.component';
import { AppliedCampaignsComponent } from './applied-campaigns/applied-campaigns.component';
import { AffiliatedCampaignsComponent } from './affiliated-campaigns/affiliated-campaigns.component';
import { RejectedCampaignsComponent } from './rejected-campaigns/rejected-campaigns.component';
import { PausedCampaignsComponent } from './paused-campaigns/paused-campaigns.component';
import { TerminatedCampaignsComponent } from './terminated-campaigns/terminated-campaigns.component';
import {DirectivesModule} from "../../../../shared/modules/directives.module";

@NgModule({
  declarations: [
    CampaignsListingComponent, RecommendedCampaignsComponent, AvailableCampaignsComponent,
    AppliedCampaignsComponent, AffiliatedCampaignsComponent, RejectedCampaignsComponent,
    PausedCampaignsComponent, TerminatedCampaignsComponent],
    imports: [
        BaseModule,
        FormsModule,
        MatExpansionModule,
        PipesModule,
        ClipModule,
        InfiniteScrollModule,
        SearchCheckboxModule,
        CampaignsSearchModule,
        AffiliationLinkUrlsModule,
        DirectivesModule
    ],
  exports: [CampaignsListingComponent],
  providers: [CampaignService, NgNavigatorShareService]
})
export class CampaignsListingModule { }
