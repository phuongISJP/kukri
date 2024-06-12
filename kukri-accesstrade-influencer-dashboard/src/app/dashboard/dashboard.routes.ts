import {Route} from '@angular/router';
import {GuardService} from '../shared/services';
import {DashboardComponent} from './dashboard.component';
import {ToBeDoneComponent} from './to-be-done.component';
import {HomeRoutes} from './home/home.routes';
import {ProductRoutes} from './product/product.routes';
import {ReportsRoutes} from './reports/reports.routes';
import {SearchRoutes} from './search/search.routes';
import {PageNotFoundRoutes} from './page-not-found/page-not-found.routes';
import {CreativeSearchRoutes} from './creative/creative-search/creative-search.routes';
import {BrandRoutes} from './brand/brand.routes';
import {AccountRoutes} from './account/account.routes';
import {OnboardingQuestionRoutes} from './onboarding-question/onboarding-question.routes';
import {CampaignDetailsRoutes} from './campaign-details/campaign-details.routes';
import {LinkRoutes} from './links/link.routes';
import {NewReportsRoutes} from './new-reports/new-reports.routes';

export const DashboardRoutes: Route[] = [
    {
        path: 'dashboard',
        component: DashboardComponent,
        children: [
            ...HomeRoutes,
            ...ProductRoutes,
            ...ReportsRoutes,
            ...SearchRoutes,
            ...PageNotFoundRoutes,
            ...CreativeSearchRoutes,
            ...BrandRoutes,
            ...AccountRoutes,
            ...OnboardingQuestionRoutes,
            ...CampaignDetailsRoutes,
            ...LinkRoutes,
            ...NewReportsRoutes,
            {
                path: 'tbd',
                component: ToBeDoneComponent
            },
        ],
        canActivate: [GuardService]
    }
];
