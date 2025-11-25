import { Routes } from '@angular/router';
import { AccountActivationComponent } from './account-activation.component';
import { ResendActivationLinkComponent } from './resend-activation-link/resend-activation-link.component';
import { ActivateAccountComponent } from './activate-account/activate-account.component';

export const AccountActivationRoutes: Routes = [
    {
        path: 'account-activation',
        component: AccountActivationComponent,
        children: [
            {
                path: 'resend-activation-link',
                component: ResendActivationLinkComponent,
                pathMatch: 'full'
            },
            {
                path: 'activate-account',
                component: ActivateAccountComponent,
                pathMatch: 'full'
            }
        ]
    }
];