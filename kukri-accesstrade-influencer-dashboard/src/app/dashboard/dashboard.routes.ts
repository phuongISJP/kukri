import { Route } from '@angular/router';
import { GuardService } from '../shared/services';
import { DashboardComponent } from './dashboard.component';
import { ToBeDoneComponent } from './to-be-done.component'
import { HomeRoutes } from './home/home.routes';
import { ProductRoutes } from './product/product.routes';
import { ProductSearchRoutes } from './product-search/product-search.routes';
import { BankAccountRoutes } from './bank-account/bank-account.routes';
import { ReportsRoutes } from './reports/reports.routes';
import { ProductResultRoutes } from './product-result/product-result.routes'

export const DashboardRoutes: Route[] = [
    {
        path: 'dashboard',
        component: DashboardComponent,
        children: [
            ...HomeRoutes,
            ...ProductRoutes,
            ...ProductSearchRoutes,
            ...BankAccountRoutes,
            ...ReportsRoutes,
            ...ProductResultRoutes,
            {
                path: 'tbd',
                component: ToBeDoneComponent
            }
        ],
        canActivate: [GuardService]
    }
];