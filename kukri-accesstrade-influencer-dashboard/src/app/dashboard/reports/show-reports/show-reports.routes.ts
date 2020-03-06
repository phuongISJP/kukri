import { Routes } from '@angular/router';
import { ShowReportsComponent } from './show-reports.component';

export const ShowReportsRoutes: Routes = [
    {
        path: 'show-reports',
        component: ShowReportsComponent,
        pathMatch: 'full'
    }
];
