import { Routes } from '@angular/router';
import { AccountSettingsComponent } from './account-settings.component';
import { WebsitesRoutes } from './websites/websites.routes';
import { BankAccountRoutes } from './bank-account/bank-account.routes';

export const AccountSettingsRoutes: Routes = [
    {
        path: 'account-settings',
        component: AccountSettingsComponent,
        children: [
            ...WebsitesRoutes,
            ...BankAccountRoutes
        ]
    }
];
