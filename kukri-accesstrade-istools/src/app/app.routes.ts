import { Routes } from '@angular/router';
import { IsToolsRoute } from './istools/istools.routes';
import { SignInRoutes } from './sign-in/sign-in.routes';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'istools',
        pathMatch: 'full'
    },
    ...IsToolsRoute,
    ...SignInRoutes
];