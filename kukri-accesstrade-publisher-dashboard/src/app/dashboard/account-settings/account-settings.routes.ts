import { Routes } from '@angular/router';
import { AccountSettingsComponent } from './account-settings.component';
import { SitesRoutes } from './sites/sites.routes';
import { BankAccountRoutes } from './bank-account/bank-account.routes';
import { PublisherAccountRoutes } from './publisher-account/publisher-account.routes';
import { BasePropertyRoutes } from './sites/base-property/base-property.routes';
import { PropertyListComponent } from './sites/property-list/property-list.component';

export const AccountSettingsRoutes: Routes = [
    {
        path: 'account-settings',
        component: AccountSettingsComponent,
        children: [
            ...SitesRoutes,
            ...BankAccountRoutes,
            ...PublisherAccountRoutes,
            {
                path: 'properties/list',
                component: PropertyListComponent,
                pathMatch: 'full'
            }
        ]
    },
    ...BasePropertyRoutes,
];
