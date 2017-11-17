import { Route } from '@angular/router';

import { PaymentsRoutes } from './payments/payments.routes';
import { SitesRoutes } from './sites/sites.routes';
import { AccountSettingsRoutes } from './account-settings/account-settings.routes';
import { TopRoutes } from './top/top.routes';
import { DashboardComponent } from './dashboard.component';
import { GuardService } from '../shared/services';
import { FaqRoutes } from './faq/faq.routes';

export const DashboardRoutes: Route[] = [
    {
        path: 'dashboard',
        component: DashboardComponent,
        children: [
            ...SitesRoutes,
            ...AccountSettingsRoutes,
            ...TopRoutes,
            ...PaymentsRoutes,
            ...FaqRoutes
        ],
        canActivate: [GuardService]
    }
];