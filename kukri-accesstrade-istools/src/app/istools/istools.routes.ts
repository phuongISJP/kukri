import { Routes } from '@angular/router';

import { IstoolsComponent } from '.';
import { TopRoutes } from './top/top.routes';
import { ReportRoutes } from './report/report.routes';
import { PublisherOnboardingEmailRoutes } from './publisher-onboarding-email/publisher-onboarding-email.routes';
import { IntegrationRoutes } from "./integration/integration.routes";
import { ConversionRoutes } from './conversion/conversion.routes';
import { ReferralRoutes } from "./referral/referral.routes";
import { AffiliationMassRestrictionRouters } from './affiliation-mass-restriction/affiliation-mass-restriction.routes';

export const IsToolsRoute: Routes = [
    {
        path: 'istools',
        component: IstoolsComponent,
        children: [
            ...TopRoutes,
            ...ReportRoutes,
            ...PublisherOnboardingEmailRoutes,
            ...IntegrationRoutes,
            ...ConversionRoutes,
            ...ReferralRoutes,
            ...AffiliationMassRestrictionRouters
        ]
    }
];
