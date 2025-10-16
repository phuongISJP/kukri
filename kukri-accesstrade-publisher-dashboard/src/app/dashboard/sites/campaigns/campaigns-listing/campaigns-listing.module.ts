import { NgNavigatorShareService } from 'ng-navigator-share';
import {
    AffiliationLinkUrlsModule,
    BaseModule,
    CampaignsSearchModule,
    DirectivesModule,
    ItemTagsModule,
    PipesModule,
    SearchCheckboxModule
} from '../../../../shared/modules';
import { NgModule } from '@angular/core';
import { CampaignsListingComponent } from './campaigns-listing.component';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { RecommendedCampaignsComponent } from './recommended-campaigns';
import { AvailableCampaignsComponent } from './available-campaigns';
import { AppliedCampaignsComponent } from './applied-campaigns';
import { RejectedCampaignsComponent } from './rejected-campaigns';
import { PausedCampaignsComponent } from './paused-campaigns';
import { TerminatedCampaignsComponent } from './terminated-campaigns';
import { AffiliatedCampaignsComponent } from './affiliated-campaigns';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import {
    PagingControllerModule
} from '../../../../shared/modules/paging-controller.module';
import {
    CampaignsGroupBlockModule
} from '../../../../shared/modules/campaigns-group-block.module';
import { MatExpansionModule } from "@angular/material/expansion";
import { BaseCampaignsListingComponent } from "./base-campaigns-listing.component";
import { CampaignService } from '../../../../shared';

@NgModule( {
    declarations: [
        BaseCampaignsListingComponent, CampaignsListingComponent, RecommendedCampaignsComponent, AvailableCampaignsComponent,
        AppliedCampaignsComponent, AffiliatedCampaignsComponent, RejectedCampaignsComponent,
        PausedCampaignsComponent, TerminatedCampaignsComponent],
    imports: [
        BaseModule,
        FormsModule,
        MatExpansionModule,
        PipesModule,
        InfiniteScrollModule,
        SearchCheckboxModule,
        CampaignsSearchModule,
        AffiliationLinkUrlsModule,
        DirectivesModule,
        PagingControllerModule,
        CampaignsGroupBlockModule,
        ItemTagsModule,
        DirectivesModule,
        NgxSkeletonLoaderModule,
    ],
    exports: [CampaignsListingComponent],
    providers: [CampaignService, NgNavigatorShareService]
} )
export class CampaignsListingModule {
}
