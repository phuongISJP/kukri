import { Routes } from '@angular/router';
import { BankAccountComponent } from './bank-account.component';
import { ShowBankAccountComponent } from './show-bank-account/show-bank-account.component';
import { UpdateBankAccountComponent } from './update-bank-account/update-bank-account.component';
import {FormGuard} from "../../../shared/guards/form.guard";


export const BankAccountRoutes: Routes = [
    {
        path: 'bank-account',
        component: BankAccountComponent,
        children: [
            {
                path: 'show',
                component: ShowBankAccountComponent,
                pathMatch: 'full'
            },
            {
                path: 'edit',
                component: UpdateBankAccountComponent,
                // canDeactivate: [FormGuard],
                pathMatch: 'full'
            }
        ]
    }
];
