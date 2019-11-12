import { Routes } from '@angular/router';
import { ResendActivationLinkComponent } from './resend-activation-link/resend-activation-link.component';

export const AccountActivationRoutes: Routes = [
    {
        path: 'account-activation',
        children: [
            {
                path: 'resend-activation-link',
                component: ResendActivationLinkComponent,
                pathMatch: 'full'
            }
        ]
    }
];