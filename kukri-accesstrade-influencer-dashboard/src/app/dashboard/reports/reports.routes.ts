import { Routes } from '@angular/router';
import { ReportsComponent } from './reports.component';
import { ShowRewardsRoutes } from './show-rewards/show-rewards.routes';
import { ShowReportsRoutes } from './show-reports/show-reports.routes';
import { ShowPaymentsRoutes } from './show-payments/show-payments.routes';

export const ReportsRoutes: Routes = [
    {
        path: 'reports',
        component: ReportsComponent,
        children: [
                   ...ShowRewardsRoutes,
                   ...ShowReportsRoutes,
                   ...ShowPaymentsRoutes,
               ]
    }
];
