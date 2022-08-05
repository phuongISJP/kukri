import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CampaignComponent } from './campaign.component';
import { ReferralCampaignModule } from "./referral-campaign/referral-campaign.module";
import { FormsModule } from "@angular/forms";
import { BaseModule } from "../../shared/modules/base.module";

@NgModule( {
    declarations: [CampaignComponent],
    imports: [
        BaseModule,
        CommonModule,
        FormsModule,
        ReferralCampaignModule
    ],
    exports: [CampaignComponent]
} )
export class CampaignModule {
}
