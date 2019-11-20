import { Route } from '@angular/router';

import { PaymentsRoutes } from './payments/payments.routes';
import { SitesRoutes } from './sites/sites.routes';
import { AccountSettingsRoutes } from './account-settings/account-settings.routes';
import { TopRoutes } from './top/top.routes';
import { DashboardComponent } from './dashboard.component';
import { GuardService } from '../shared/services';
import { SupportRoutes } from './support/support.routes';
import { FaqRoutes } from './faq/faq.routes';
import { AboutUsRoutes } from './about-us/about-us.routes';
import { WelcomeMessagesRoutes } from './welcome-messages/welcome-messages.routes';

export const DashboardRoutes: Route[] = [
    {
        path: 'dashboard',
        component: DashboardComponent,
        children: [
            ...SitesRoutes,
            ...AccountSettingsRoutes,
            ...TopRoutes,
            ...PaymentsRoutes,
            ...SupportRoutes,
            ...FaqRoutes,
            ...AboutUsRoutes,
            ...WelcomeMessagesRoutes
        ],
        canActivate: [GuardService]
    },
    {
        path: 'dashboard',
        component: DashboardComponent,
        children: [
            ...TopRoutes,
        ],
        canActivate: [GuardService]
    }
];