import { Routes } from '@angular/router';
import { RewardReportComponent } from '../reward-report/reward-report.component';
import { RewardDetailComponent } from '../reward-report';

export const RewardReportsRoutes: Routes = [
    {
        path: 'reward-report',
        children: [
            {
                path: '',
                component: RewardReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'reward-detail',
                component: RewardDetailComponent,
                pathMatch: 'full'
            }
        ]
    }
];
