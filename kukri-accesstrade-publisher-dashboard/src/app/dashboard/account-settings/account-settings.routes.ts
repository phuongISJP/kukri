import { Routes } from '@angular/router';
import { AccountSettingsComponent } from './account-settings.component';
import { SitesRoutes } from './sites/sites.routes';
import { BankAccountRoutes } from './bank-account/bank-account.routes';
import { PublisherAccountRoutes } from './publisher-account/publisher-account.routes';
import {BasePropertyRoutes} from './sites/base-property/base-property.routes';
import {PropertyListComponent} from "./sites/property-list/property-list.component";
import {CreatePropertyComponent} from "./sites/create-property/create-property.component";
import {ShowBankAccountComponent} from "./bank-account/show-bank-account/show-bank-account.component";
import {UpdateBankAccountComponent} from "./bank-account/update-bank-account/update-bank-account.component";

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
    {
        path: 'account-settings/property/new',
        component: CreatePropertyComponent,
        pathMatch: 'full'
    },
    ...BasePropertyRoutes,
];
