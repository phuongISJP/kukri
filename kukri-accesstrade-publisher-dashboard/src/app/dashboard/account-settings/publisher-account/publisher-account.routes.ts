import { Routes } from '@angular/router';
import { PublisherAccountComponent } from './publisher-account.component';
import { UpdatePasswordComponent } from './update-password/update-password.component';


export const PublisherAccountRoutes: Routes = [
    {
        path: 'publisher-account',
        component: PublisherAccountComponent,
        children: [
            {
                path: 'update-password',
                component: UpdatePasswordComponent,
                pathMatch: 'full'
            }
        ]
    }
];
