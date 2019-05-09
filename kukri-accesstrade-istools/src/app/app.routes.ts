import { Routes } from '@angular/router';

import { IstoolsRoutes } from './istools/istools.routes';
import { SignInRoutes } from './sign-in/sign-in.routes';


export const routes: Routes = [
    {
        path: '',
        redirectTo: 'istools',
        pathMatch: 'full'
    },
    ...IstoolsRoutes,
    ...SignInRoutes
];