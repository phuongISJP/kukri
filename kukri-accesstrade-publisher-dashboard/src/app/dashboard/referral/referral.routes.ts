import { Routes } from '@angular/router';
import { ReferralComponent } from './referral.component';
import { InvitationUrlRoutes } from './invitation-url/invitation-url.routes';

export const ReferralRoutes: Routes = [
    {
        path: 'referral',
       component: ReferralComponent,
        children: [
                   ...InvitationUrlRoutes
        ]
    }
];
