import { Route } from '@angular/router';

import { TopRoutes } from './top/top.routes';
import { ReportRoutes } from './report/report.routes'
import { PublisherOnboardingEmailRoutes } from './publisher-onboarding-email/publisher-onboarding-email.routes';
import { IstoolsComponent } from './istools.component';
import { IntegrationRoutes } from "./integration/integration.routes";

export const IstoolsRoutes: Route[] = [
    {
        path: 'istools',
        component: IstoolsComponent,
        children: [
            ...TopRoutes,
            ...ReportRoutes,
            ...PublisherOnboardingEmailRoutes,
            ...IntegrationRoutes
        ]
    }
];