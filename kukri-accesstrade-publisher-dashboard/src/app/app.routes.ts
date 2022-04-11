import { Routes } from '@angular/router';

import { SignInRoutes } from './sign-in/sign-in.routes';
import { SignUpRoutes } from './sign-up/sign-up.routes';
import { DashboardRoutes } from './dashboard/dashboard.routes';
import { AccountActivationRoutes } from './account-activation/account-activation.routes';
import { BrandBiddingKeywordsRoutes } from './brand-bidding-keywords/brand-bidding-keywords.routes';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ...SignInRoutes,
    ...SignUpRoutes,
    ...DashboardRoutes,
    ...AccountActivationRoutes,
    ...BrandBiddingKeywordsRoutes
];