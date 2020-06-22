import { Route } from '@angular/router';
import { ReferralComponent } from './referral.component';
import { InvitationUrlRoutes } from './invitation-url/invitation-url.routes';
import { RefereeReportRoutes } from './referee-report/referee-report.routes';

export const ReferralRoutes: Route[] = [
    {
        path: 'referral',
        component: ReferralComponent,
        children: [
            ...InvitationUrlRoutes,
            ...RefereeReportRoutes
        ]
    }
];
