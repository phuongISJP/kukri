import { NgModule } from "@angular/core";
import {
    AvailableCampaignsModule
} from "./available-campaigns/available-campaigns.module";
import { CampaignsDetailsModule } from "./campaigns-details/campaigns-details.module";
import { CampaignsListingModule } from "./campaigns-listing/campaigns-listing.module";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { LoaderModule } from "../../../shared/modules";
import {
    AffiliationStatusIconClassPipe,
    CampaignService,
    CampaignTabService, CheckboxFilterPipe, CheckboxNamesPipe, CheckboxService,
    CreativeService, ItemValuesPipe,
    SiteService
} from "../../../shared";
import { CampaignsComponent } from "./campaigns.component";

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
    exports: [CampaignsComponent]
})

export class CampaignsModule { }
