import { Routes } from '@angular/router';
import { BankAccountComponent } from './bank-account.component';
import { BankAccountInfoComponent } from './bank-account-info/bank-account-info.component';
import { UpdateBankAccountComponent } from './update-bank-account/update-bank-account.component';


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
                component: UpdateBankAccountComponent,
                pathMatch: 'full'
            }
        ]
    }
];
