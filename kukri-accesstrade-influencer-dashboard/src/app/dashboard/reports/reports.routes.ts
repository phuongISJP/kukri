import { Routes } from '@angular/router';
import { ReportsComponent } from './reports.component';
import { LatestReportComponent } from './latest-report/latest-report.component';
import { PaymentReportComponent } from './payment-report/payment-report.component';
import { RewardReportsRoutes } from './reward-report/reward-report.routes';


export const ReportsRoutes: Routes = [
    {
        path: 'reports',
        component: ReportsComponent,
        children: [
                        ...RewardReportsRoutes,
                       {
                        path: '',
                        component: LatestReportComponent,
                        pathMatch: 'full'
                       },
                       {
                           path: 'payment-report',
                           component: PaymentReportComponent,
                           pathMatch: 'full'
                       }
                   ]
    }
];
