import { Routes } from '@angular/router';
import { DashboardRoutes } from './dashboard/dashboard.routes';
import { SignInRoutes } from './sign-in/sign-in.routes';
import { UserRedirectionRoutes } from './user-redirection/user-redirection.routes';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ...DashboardRoutes,
    ...SignInRoutes,
    ...UserRedirectionRoutes,
];
