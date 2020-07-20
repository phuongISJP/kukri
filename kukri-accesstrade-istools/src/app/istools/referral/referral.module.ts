import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReferralComponent } from "./referral.component";
import { CampaignSettingModule } from "./campaign-setting/campaign-setting.module";
import { BaseModule } from "../../shared/modules/base.module";

@NgModule( {
    imports: [
        BaseModule,
        CommonModule,
        CampaignSettingModule
    ],
    declarations: [
        ReferralComponent
    ],
    exports: [ReferralComponent]
} )
export class ReferralModule { }
