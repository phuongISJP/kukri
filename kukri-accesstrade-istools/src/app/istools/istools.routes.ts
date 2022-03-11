import { Routes } from '@angular/router';

import { IstoolsComponent } from '.';
import { TopRoutes } from './top/top.routes';
import { ReportRoutes } from './report/report.routes';
import { OnboardingEmailRoutes } from './onboarding-email/onboarding-email.routes';
import { IntegrationRoutes } from "./integration/integration.routes";
import { ConversionRoutes } from './conversion/conversion.routes';
import { ReferralRoutes } from "./referral/referral.routes";
import { AffiliationMassRestrictionRoutes } from './affiliation-mass-restriction/affiliation-mass-restriction.routes';
import { brandBiddingDetectionRoutes } from "./brand-bidding-detection/";
import { ProductFeedRoutes } from "./product-feed/product-feed.routes";
import { CampaignClosureRoutes } from './campaign-closure/campaign-closure.routes';
import { CampaignBudgetRoutes } from "./campaign-budget/campaign-budget.routes";
import { FeaturedCampaignRoutes } from "./featured-campaign/featured-campaign.routes";

export const IsToolsRoute: Routes = [
    {
        path: 'istools',
        component: IstoolsComponent,
        children: [
            ...TopRoutes,
            ...ReportRoutes,
            ...OnboardingEmailRoutes,
            ...IntegrationRoutes,
            ...ConversionRoutes,
            ...ReferralRoutes,
            ...AffiliationMassRestrictionRoutes,
            ...brandBiddingDetectionRoutes,
            ...ProductFeedRoutes,
            ...CampaignClosureRoutes,
            ...CampaignBudgetRoutes,
            ...FeaturedCampaignRoutes
        ]
    }
];
