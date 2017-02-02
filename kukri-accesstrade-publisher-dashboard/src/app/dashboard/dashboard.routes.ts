import { Route } from '@angular/router';

import { CampaignsRoutes } from './campaigns/campaigns.routes';
import { ReportsRoutes } from './reports/reports.routes';
import { AccountSettingsRoutes } from './account-settings/account-settings.routes';
import { TopRoutes } from './top/top.routes';
import { DashboardComponent } from './dashboard.component';

export const DashboardRoutes: Route[] = [
    {
        path: 'dashboard',
        component: DashboardComponent,
        children: [
            ...CampaignsRoutes,
            ...ReportsRoutes,
            ...AccountSettingsRoutes,
            ...TopRoutes
        ]
    }
];