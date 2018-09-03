import { Routes } from '@angular/router';

import { IstoolsRoutes } from './istools/istools.routes';


export const routes: Routes = [
    { path: '', redirectTo: 'istools', pathMatch: 'full' },
    ...IstoolsRoutes
];