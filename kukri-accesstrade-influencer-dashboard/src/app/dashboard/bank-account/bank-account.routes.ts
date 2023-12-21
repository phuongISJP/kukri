import {Routes} from '@angular/router';
import {BankAccountComponent} from './bank-account.component';
import {MaintenanceComponent} from './maintenance/maintenance.component';

export const BankAccountRoutes: Routes = [
    {
        path: 'bank-account',
        component: BankAccountComponent,
        children: [
            {
                path: 'new',
                component: MaintenanceComponent,
                pathMatch: 'full',
                data: {animation: 'NewBankAccount'}
            },
            {
                path: 'edit',
                component: MaintenanceComponent,
                pathMatch: 'full',
                data: {animation: 'EditBankAccount'}
            },
            {
                path: '',
                component: MaintenanceComponent,
                pathMatch: 'full'
            }
        ]
    }
];
