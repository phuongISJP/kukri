import { Route } from "@angular/router";
import { ReferralCampaignComponent } from "./referral-campaign.component";

export const ReferralCampaignRoutes: Route[] = [
    {
        path: 'referral-campaign',
        component: ReferralCampaignComponent,
        pathMatch: 'full',
        data: { animation: 'referralCampaignState' }
    }
];