import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoaderModule } from '../../../shared/modules';
import {
    AffiliationStatusIconClassPipe,
    CheckboxFilterPipe,
    CheckboxNamesPipe,
    ItemValuesPipe
} from '../../../shared/pipes';
import {
    CampaignService,
    CampaignTabService,
    CheckboxService,
    CreativeService,
    SiteService
} from '../../../shared/services';
import { AvailableCampaignsModule } from './available-campaigns/available-campaigns.module';
import { CampaignsComponent } from './campaigns.component';
import { CampaignAdvancedSearchModule } from './campaign-advanced-search/campaign-advanced-search.module';
import { CampaignTabsComponent } from './campaign-tabs/campaign-tabs.component';
import { CampaignTabsModule } from './campaign-tabs/campaign-tabs.module';
import { CampaignsDetailsModule } from './campaigns-details/campaigns-details.module';
import { CampaignsListingModule } from './campaigns-listing/campaigns-listing.module';

@NgModule({
    imports: [
        AvailableCampaignsModule,
        CommonModule,
        CampaignAdvancedSearchModule,
        CampaignsDetailsModule,
        CampaignsListingModule,
        CampaignTabsModule,
        RouterModule,
        LoaderModule
    ],
    providers: [
        AffiliationStatusIconClassPipe,
        CampaignService,
        CampaignTabService,
        CheckboxFilterPipe,
        CheckboxNamesPipe,
        CheckboxService,
        CreativeService,
        SiteService,
        ItemValuesPipe 
    ],
    declarations: [ CampaignsComponent ],
    exports: [ CampaignsComponent ],
    entryComponents: [ CampaignTabsComponent ]
})

export class CampaignsModule { }