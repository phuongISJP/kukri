import { Routes } from '@angular/router';
import { SitesComponent } from './sites.component';
import { CampaignsRoutes } from './campaigns/campaigns.routes';
import { ReportsRoutes } from './reports/reports.routes';
import { AiOptimizerRoutes } from './ai-optimizer/ai-optimizer.routes';
import { CreativesRoutes } from './creatives/creatives.routes';
import { SmartLinkTagRoutes } from "./smart-link-tag/smart-link-tag.routes";

export const SitesRoutes: Routes = [
    {
        path: 'sites',
        component: SitesComponent,
        children: [
            ...CampaignsRoutes,
            ...ReportsRoutes,
            ...AiOptimizerRoutes,
            ...CreativesRoutes,
            ...SmartLinkTagRoutes
        ]
    }
];
