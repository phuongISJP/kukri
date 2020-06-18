import { Routes } from '@angular/router';
import { ReportsComponent } from './reports.component';
import { LatestReportComponent } from './latest-report/latest-report.component';
import { PaymentReportComponent } from './payment-report/payment-report.component';
import { RewardDetailComponent } from './reward-detail/reward-detail.component';
import { RewardReportComponent } from './reward-report/reward-report.component';


export const ReportsRoutes: Routes = [
    {
        path: 'reports',
        component: ReportsComponent,
        children: [
                       {
                        path: '',
                        component: LatestReportComponent,
                        pathMatch: 'full'
                       },
                       {
                           path: 'payment-report',
                           component: PaymentReportComponent,
                           pathMatch: 'full'
                       },
                       {
                            path: 'reward-report',
                            component: RewardReportComponent,
                            pathMatch: 'full'
                       },
                       {
                            path: 'reward-detail/:transactionId',
                            component: RewardDetailComponent,
                            pathMatch: 'full'
                       }
                   ]
    }
];
