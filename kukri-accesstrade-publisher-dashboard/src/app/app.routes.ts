import { Routes } from '@angular/router';

import { SignInRoutes } from './sign-in/sign-in.routes';
import { SignUpRoutes } from './sign-up/sign-up.routes';
import { DashboardRoutes } from './dashboard/dashboard.routes';
import { AccountActivationRoutes } from './account-activation/account-activation.Routes';


export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ...SignInRoutes,
    ...SignUpRoutes,
    ...DashboardRoutes,
    ...AccountActivationRoutes
];