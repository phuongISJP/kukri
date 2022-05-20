import { Routes } from '@angular/router';
import { BankAccountComponent } from './bank-account.component';
import { NewBankAccountComponent } from './new-bank-account/new-bank-account.component';
import { BankAccountEditorComponent } from './bank-account-editor/bank-account-editor.component';
import { BankAccountDetailsComponent } from './bank-account-details/bank-account-details.component';

export const BankAccountRoutes: Routes = [
    {
        path: 'bank-account',
        component: BankAccountComponent,
        children: [
            {
                path: 'new',
                component: NewBankAccountComponent,
                pathMatch: 'full',
                data:{ animation: 'NewBankAccount'}
            },
            {
                path: 'edit',
                component: BankAccountEditorComponent,
                pathMatch: 'full',
                data:{ animation: 'EditBankAccount'}
            },
            {
                path: '',
                component: BankAccountDetailsComponent,
                pathMatch: 'full'
            }
        ]
    }
];
