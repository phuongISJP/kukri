import { Routes } from '@angular/router';
import { ReportsComponent } from './reports.component';
import { LastestReportComponent } from './lastest-report/lastest-report.component';
import { RewardReportComponent } from './reward-report/reward-report.component';
import { PaymentReportComponent } from './payment-report/payment-report.component';


export const ReportsRoutes: Routes = [
    {
        path: 'reports',
        component: ReportsComponent,
        children: [
                       {
                        path: '',
                        component: LastestReportComponent,
                        pathMatch: 'full'
                       },
                       {
                           path: 'reward-report',
                           component: RewardReportComponent,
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
