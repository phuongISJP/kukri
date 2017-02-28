import { Routes } from '@angular/router';
import { SitesComponent } from './sites.component';
import { CampaignsRoutes } from './campaigns/campaigns.routes';
import { ReportsRoutes } from './reports/reports.routes';

export const SitesRoutes: Routes = [
    {
        path: 'sites',
        component: SitesComponent,
        children: [
            ...CampaignsRoutes,
            ...ReportsRoutes,
        ]
    }
];
