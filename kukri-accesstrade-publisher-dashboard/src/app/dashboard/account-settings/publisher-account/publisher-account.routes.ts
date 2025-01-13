import { Routes } from '@angular/router';
import { PublisherAccountComponent } from './publisher-account.component';
import { ShowAccountDetailsComponent } from './show-account-details/show-account-details.component';


export const PublisherAccountRoutes: Routes = [
    {
        path: 'publisher-account',
        component: PublisherAccountComponent,
        children: [
            {
                path: 'show',
                component: ShowAccountDetailsComponent,
                pathMatch: 'full'
            },
        ]
    }
];
