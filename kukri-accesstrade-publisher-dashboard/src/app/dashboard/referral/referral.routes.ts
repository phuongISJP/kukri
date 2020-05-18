import { Route } from '@angular/router';
import { ReferralComponent } from './referral.component';
import { InvitationUrlRoutes } from './invitation-url/invitation-url.routes';

export const ReferralRoutes: Route[] = [
    {
        path: 'referral',
        component: ReferralComponent,
        children: [
                   ...InvitationUrlRoutes
        ]
    }
];
