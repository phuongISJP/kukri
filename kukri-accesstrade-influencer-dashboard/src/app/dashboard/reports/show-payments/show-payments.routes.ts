import { Routes } from '@angular/router';
import { ShowPaymentsComponent } from './show-payments.component';

export const ShowPaymentsRoutes: Routes = [
    {
        path: 'show-payments',
        component: ShowPaymentsComponent,
        pathMatch: 'full'
    }
];
