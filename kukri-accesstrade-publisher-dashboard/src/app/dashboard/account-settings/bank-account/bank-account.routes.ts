import { Routes } from '@angular/router';
import { BankAccountComponent } from './bank-account.component';
import { ShowBankAccountComponent } from './show-bank-account/show-bank-account.component';


export const BankAccountRoutes: Routes = [
    {
        path: 'bank-account',
        component: BankAccountComponent,
        children: [
            {
                path: 'show',
                component: ShowBankAccountComponent,
                pathMatch: 'full'
            }
        ]
    }
];
