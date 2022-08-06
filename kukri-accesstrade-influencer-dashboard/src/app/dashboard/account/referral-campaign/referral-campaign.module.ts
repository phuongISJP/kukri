import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReferralCampaignComponent } from "./referral-campaign.component";
import { BaseModule } from "../../../shared/modules/base.module";
import { FormsModule } from "@angular/forms";
import { CampaignService } from "../../../shared/";
import { ClipModule } from "ng2-clip";

@NgModule( {
    declarations: [ReferralCampaignComponent],
    imports: [
        BaseModule,
        CommonModule,
        FormsModule,
        ClipModule
    ],
    exports: [ReferralCampaignComponent],
    providers: [CampaignService]
} )
export class ReferralCampaignModule {
}
