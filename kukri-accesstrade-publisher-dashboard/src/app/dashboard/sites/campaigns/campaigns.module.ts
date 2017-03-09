import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { CampaignsComponent } from './campaigns.component';
import { NewCampaignsModule } from './new-campaigns/new-campaigns.module';
import { AffiliatedCampaignsModule } from './affiliated-campaigns/affiliated-campaigns.module';
import { AppliedCampaignsModule } from './applied-campaigns/applied-campaigns.module';
import { RejectedCampaignsModule } from './rejected-campaigns/rejected-campaigns.module';
import { CampaignAdvancedSearchModule } from './campaign-advanced-search/campaign-advanced-search.module';
import { CampaignTabsModule } from './campaign-tabs/campaign-tabs.module';
import { LoaderModule } from '../../../shared/modules';


@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        NewCampaignsModule,
        AffiliatedCampaignsModule,
        AppliedCampaignsModule,
        RejectedCampaignsModule,
        CampaignAdvancedSearchModule,
        CampaignTabsModule,
        LoaderModule
    ],
    declarations: [CampaignsComponent],
    exports: [CampaignsComponent]
})

export class CampaignsModule { }