import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { CampaignsComponent } from './campaigns.component';
import { CampaignTabsComponent } from './campaign-tabs/campaign-tabs.component';
import { AvailableCampaignsModule } from './available-campaigns/available-campaigns.module';
import { AffiliatedCampaignsModule } from './affiliated-campaigns/affiliated-campaigns.module';
import { AppliedCampaignsModule } from './applied-campaigns/applied-campaigns.module';
import { RejectedCampaignsModule } from './rejected-campaigns/rejected-campaigns.module';
import { RecommendedCampaignsModule } from './recommended-campaigns/recommended-campaigns.module';
import { CampaignAdvancedSearchModule } from './campaign-advanced-search/campaign-advanced-search.module';
import { CampaignTabsModule } from './campaign-tabs/campaign-tabs.module';
import { LoaderModule } from '../../../shared/modules';

import { CampaignService, CampaignTabService, CreativeService, SiteService, CheckboxService } from '../../../shared/services';
import { CheckboxNamesPipe, ItemValuesPipe, CheckboxFilterPipe, AffiliationStatusIconClassPipe } from '../../../shared/pipes';
import { CampaignsListingModule } from './campaigns-listing/campaigns-listing.module';


@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        AvailableCampaignsModule,
        AffiliatedCampaignsModule,
        AppliedCampaignsModule,
        RejectedCampaignsModule,
        RecommendedCampaignsModule,
        CampaignAdvancedSearchModule,
        CampaignTabsModule,
        LoaderModule,
        CampaignsListingModule
    ],
    providers: [CampaignService, CampaignTabService, CreativeService, SiteService, CheckboxService, CheckboxNamesPipe, ItemValuesPipe, CheckboxFilterPipe, AffiliationStatusIconClassPipe],
    declarations: [CampaignsComponent],
    exports: [CampaignsComponent],
    entryComponents: [CampaignTabsComponent]
})

export class CampaignsModule { }