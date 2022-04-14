import { Routes } from '@angular/router';
import { BankAccountComponent } from './bank-account.component';
import { BankAccountEditorComponent } from './bank-account-editor/bank-account-editor.component';

export const BankAccountRoutes: Routes = [
    {
        path: 'bank-account',
        component: BankAccountComponent,
        children: [
            {
                path: 'edit',
                component: BankAccountEditorComponent,
                pathMatch: 'full'
            }
        ]
    }
];
