import { Routes } from '@angular/router';
import { PublisherAccountComponent } from './publisher-account.component';
import { UpdatePasswordComponent } from './update-password/update-password.component';
import { ShowAccountDetailsComponent } from './show-account-details/show-account-details.component'
import { UpdateAccountDetailsComponent } from './update-account-details/update-account-details.component'


export const PublisherAccountRoutes: Routes = [
    {
        path: 'publisher-account',
        component: PublisherAccountComponent,
        children: [
            {
                path: 'update-password',
                component: UpdatePasswordComponent,
                pathMatch: 'full'
            },
            {
                path: 'show',
                component: ShowAccountDetailsComponent,
                pathMatch: 'full'
            },
            {
                path: 'edit',
                component: UpdateAccountDetailsComponent,
                pathMatch: 'full'
            }
        ]
    }
];
