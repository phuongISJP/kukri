import { Route } from '@angular/router';

import { PaymentsRoutes } from './payments/payments.routes';
import { SitesRoutes } from './sites/sites.routes';
import { AccountSettingsRoutes } from './account-settings/account-settings.routes';
import { TopRoutes } from './top/top.routes';
import { DashboardComponent } from './dashboard.component';
import { GuardService } from '../shared';
import { SupportRoutes } from './support/support.routes';
import { FaqRoutes } from './faq/faq.routes';
import { AboutUsRoutes } from './about-us/about-us.routes';
import { WelcomeMessagesRoutes } from './welcome-messages/welcome-messages.routes';
import { QuickQuestionsRoutes } from './quick-questions/quick-questions.routes';
import { ReferralRoutes } from './referral/referral.routes';
import { NotificationListingRoutes } from './notification-listing/notification-listing.routes';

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
            ...WelcomeMessagesRoutes,
            ...QuickQuestionsRoutes,
            ...ReferralRoutes,
            ...NotificationListingRoutes,
        ],
        canActivate: [GuardService]
    }
];