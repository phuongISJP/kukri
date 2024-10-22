import { Routes } from '@angular/router';
import { BankAccountHistoryComponent } from './bank-account-history.component';

export const BankAccountHistoryRoutes: Routes = [
    {
        path: 'bank-account-history',
        component: BankAccountHistoryComponent,
        pathMatch: 'full'
    }
];
