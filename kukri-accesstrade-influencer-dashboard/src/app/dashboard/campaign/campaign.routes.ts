
import { Route } from "@angular/router";
import { CampaignComponent } from "./campaign.component";
import { ReferralCampaignRoutes } from "./referral-campaign/referral-campaign.routes";

export const CampaignRoutes: Route[] = [
    {
        path: 'campaign',
        component: CampaignComponent,
        children: [
            ...ReferralCampaignRoutes
        ],
    }
];