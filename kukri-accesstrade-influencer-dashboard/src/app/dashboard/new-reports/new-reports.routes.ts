import { Routes } from '@angular/router';
import { NewReportsComponent } from './new-reports.component';
import { NewLatestReportComponent } from './new-latest-report/new-latest-report.component';
import { NewPaymentReportComponent } from './new-payment-report/new-payment-report.component';
import { NewRewardDetailComponent } from './new-reward-detail/new-reward-detail.component';
import { NewRewardReportComponent } from './new-reward-report/new-reward-report.component';


export const NewReportsRoutes: Routes = [
    {
        path: 'new-reports',
        component: NewReportsComponent,
        children: [
                       {
                           path: '',
                           component: NewLatestReportComponent,
                           pathMatch: 'full',
                           data: { animation: 'Reports'}
                       },
                       {
                           path: 'new-payment-report',
                           component: NewPaymentReportComponent,
                           pathMatch: 'full',
                           data: { animation: 'PaymentReport'}
                       },
                       {
                           path: 'new-reward-detail',
                           component: NewRewardDetailComponent,
                           pathMatch: 'prefix',
                           data: { animation: 'RewardDetail'}
                       },
                       {
                           path: 'new-reward-report',
                           component: NewRewardReportComponent,
                           pathMatch: 'full',
                           data: { animation: 'RewardReport'}
                       }
                   ]
    }
];
