import { Routes } from '@angular/router';
import { ReportsComponent } from './reports.component';
import { LastestReportRoutes } from './lastest-report/lastest-report.routes';
import { RewardReportRoutes } from './reward-report/reward-report.routes';
import { PaymentReportRoutes } from './payment-report/payment-report.routes';

export const ReportsRoutes: Routes = [
    {
        path: 'reports',
        component: ReportsComponent,
        children: [
                   ...LastestReportRoutes,
                   ...RewardReportRoutes,
                   ...PaymentReportRoutes,
               ]
    }
];
