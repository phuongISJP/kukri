import { Routes } from '@angular/router';

import { SignInRoutes } from './sign-in/sign-in.routes';
import { SignUpRoutes } from './sign-up/sign-up.routes';
import { DashboardRoutes } from './dashboard/dashboard.routes';


export const routes: Routes = [
    { path: '', redirectTo: 'sign-in', pathMatch: 'full' },
    ...SignInRoutes,
    ...SignUpRoutes,
    ...DashboardRoutes
];