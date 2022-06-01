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

@NgModule({
    imports: [
        AvailableCampaignsModule,
        CampaignsDetailsModule,
        CampaignsListingModule,
        CommonModule,
        RouterModule,
        LoaderModule
    ],
    providers: [CampaignService, CampaignTabService, CreativeService, SiteService, CheckboxService, CheckboxNamesPipe, ItemValuesPipe, CheckboxFilterPipe, AffiliationStatusIconClassPipe],
    declarations: [CampaignsComponent],
    exports: [CampaignsComponent],
    entryComponents: [CampaignsComponent]
})

export class CampaignsModule { }