import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { CampaignsComponent } from './campaigns.component';
import { CampaignTabsComponent } from './campaign-tabs/campaign-tabs.component';
import { CampaignTabsModule } from './campaign-tabs/campaign-tabs.module';
import { LoaderModule } from '../../../shared/modules';

import { CampaignService, CampaignTabService, CreativeService, SiteService, CheckboxService } from '../../../shared/services';
import { CheckboxNamesPipe, ItemValuesPipe, CheckboxFilterPipe, AffiliationStatusIconClassPipe } from '../../../shared/pipes';
import { CampaignsListingModule } from './campaigns-listing/campaigns-listing.module';
import { AvailableCampaignsModule } from './available-campaigns/available-campaigns.module';
import { CampaignsDetailsModule } from './campaigns-details/campaigns-details.module';

@NgModule({
    imports: [
        AvailableCampaignsModule,
        CommonModule,
        RouterModule,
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