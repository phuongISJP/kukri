import { Routes } from '@angular/router';
import { DashboardRoutes } from './dashboard/dashboard.routes';
import { SignInRoutes } from './sign-in/sign-in.routes';
import { UserRedirectionRoutes } from './user-redirection/user-redirection.routes';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ...DashboardRoutes,
    ...SignInRoutes,
    ...UserRedirectionRoutes,
    { path: '**', component: PagenotfoundComponent},
];