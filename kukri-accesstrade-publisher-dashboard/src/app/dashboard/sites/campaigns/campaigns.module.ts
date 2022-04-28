import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { LoaderModule } from '../../../shared/modules';
import { CampaignService, CampaignTabService, CreativeService, SiteService, CheckboxService } from '../../../shared/services';
import { CheckboxNamesPipe, ItemValuesPipe, CheckboxFilterPipe, AffiliationStatusIconClassPipe } from '../../../shared/pipes';
import { AvailableCampaignsModule } from './available-campaigns/available-campaigns.module';
import { CampaignsComponent } from './campaigns.component';
import { CampaignsDetailsModule } from './campaigns-details/campaigns-details.module';
import { CampaignsListingModule } from './campaigns-listing/campaigns-listing.module';
import { CampaignTabsComponent } from './campaign-tabs/campaign-tabs.component';
import { CampaignTabsModule } from './campaign-tabs/campaign-tabs.module';
import { CreativeDetailsModule } from './creative-details/creative-details.module';

@NgModule({
    imports: [
        AvailableCampaignsModule,
        CampaignsDetailsModule,
        CampaignsListingModule,
        CampaignTabsModule,
        CommonModule,
        CreativeDetailsModule,
        RouterModule,
        LoaderModule
    ],
    providers: [CampaignService, CampaignTabService, CreativeService, SiteService, CheckboxService, CheckboxNamesPipe, ItemValuesPipe, CheckboxFilterPipe, AffiliationStatusIconClassPipe],
    declarations: [CampaignsComponent],
    exports: [CampaignsComponent],
    entryComponents: [CampaignTabsComponent]
})

export class CampaignsModule { }