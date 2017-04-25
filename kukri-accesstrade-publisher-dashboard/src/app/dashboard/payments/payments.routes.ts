import { Routes } from '@angular/router';
import { PaymentsComponent } from './payments.component';

export const PaymentsRoutes: Routes = [
    {
        path: 'payments',
        component: PaymentsComponent,
        pathMatch: 'full'
    }
];
