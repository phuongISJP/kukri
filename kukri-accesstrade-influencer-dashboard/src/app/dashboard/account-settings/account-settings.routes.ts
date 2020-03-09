import { Routes } from '@angular/router';
import { AccountSettingsComponent } from './account-settings.component';
import { BankAccountRoutes } from './bank-account/bank-account.routes';

export const AccountSettingsRoutes: Routes = [
    {
        path: 'account-settings',
        component: AccountSettingsComponent,
        children: [
            ...BankAccountRoutes
        ]
    }
];
