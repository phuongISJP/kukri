import { Routes } from '@angular/router';
import { BankAccountComponent } from './bank-account.component';
import { BankAccountInfoComponent } from './bank-account-info/bank-account-info.component';
import { BankAccountEditorComponent } from './bank-account-editor/bank-account-editor.component';
import { BankAccountDetailsComponent } from './bank-account-details/bank-account-details.component';

export const BankAccountRoutes: Routes = [
    {
        path: 'bank-account',
        component: BankAccountComponent,
        children: [
            {
                path: '',
                component: BankAccountInfoComponent,
                pathMatch: 'full'
            },
            {
                path: 'edit',
                component: BankAccountEditorComponent,
                pathMatch: 'full'
            },
            {
                path: 'details',
                component: BankAccountDetailsComponent,
                pathMatch: 'full'
            }
        ]
    }
];
