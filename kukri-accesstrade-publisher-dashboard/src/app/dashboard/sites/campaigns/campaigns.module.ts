import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { AppliedCampaignsModule } from './applied-campaigns/applied-campaigns.module';
import { CampaignsComponent } from './campaigns.component';
import { CampaignAdvancedSearchModule } from './campaign-advanced-search/campaign-advanced-search.module';
import { CampaignsDetailsModule } from './campaigns-details/campaigns-details.module';
import { CampaignsListingModule } from './campaigns-listing/campaigns-listing.module';
import { CampaignTabsComponent } from './campaign-tabs/campaign-tabs.component';
import { CampaignTabsModule } from './campaign-tabs/campaign-tabs.module';

import { LoaderModule } from '../../../shared/modules';
import { CheckboxNamesPipe, ItemValuesPipe, CheckboxFilterPipe, AffiliationStatusIconClassPipe } from '../../../shared/pipes';
import { CampaignService, CampaignTabService, CreativeService, SiteService, CheckboxService } from '../../../shared/services';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        AppliedCampaignsModule,
        CampaignAdvancedSearchModule,
        CampaignTabsModule,
        LoaderModule,
        CampaignsListingModule,
        CampaignsDetailsModule
    ],
    providers: [CampaignService, CampaignTabService, CreativeService, SiteService, CheckboxService, CheckboxNamesPipe, ItemValuesPipe, CheckboxFilterPipe, AffiliationStatusIconClassPipe],
    declarations: [CampaignsComponent],
    exports: [CampaignsComponent],
    entryComponents: [CampaignTabsComponent]
})

export class CampaignsModule { }