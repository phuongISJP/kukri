import { Routes } from '@angular/router';
import { RewardReportComponent } from './reward-report.component';

export const RewardReportRoutes: Routes = [
    {
        path: 'reward-report',
        component: RewardReportComponent,
        pathMatch: 'full'
    }
];
