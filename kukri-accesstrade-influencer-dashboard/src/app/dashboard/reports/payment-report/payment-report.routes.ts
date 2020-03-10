import { Routes } from '@angular/router';
import { PaymentReportComponent } from './payment-report.component';

export const PaymentReportRoutes: Routes = [
    {
        path: 'payment-report',
        component: PaymentReportComponent,
        pathMatch: 'full'
    }
];
