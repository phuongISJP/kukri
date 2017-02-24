import { Route } from '@angular/router';

import { SitesRoutes } from './sites/sites.routes';
import { AccountSettingsRoutes } from './account-settings/account-settings.routes';
import { TopRoutes } from './top/top.routes';
import { DashboardComponent } from './dashboard.component';
import { GuardService } from '../shared/services';

export const DashboardRoutes: Route[] = [
    {
        path: 'dashboard',
        component: DashboardComponent,
        children: [
            ...SitesRoutes,
            ...AccountSettingsRoutes,
            ...TopRoutes
        ],
        canActivate: [GuardService]
    }
];