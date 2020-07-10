import { Routes } from "@angular/router";
import { ReferralComponent } from "./referral.component";
import { CampaignSettingRoutes } from "./campaign-setting/campaign-setting.routes";

export const ReferralRoutes: Routes = [
    {
        path: 'referral',
        component: ReferralComponent,
        children: [
            ...CampaignSettingRoutes
        ]
    }
];