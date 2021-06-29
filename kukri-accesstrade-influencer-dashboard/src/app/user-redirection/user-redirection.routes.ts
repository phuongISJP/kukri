import { Routes } from '@angular/router';
import { UserRedirectionComponent } from './user-redirection.component';

export const UserRedirectionRoutes: Routes = [
    {
        path: 'user-redirection',
        children: [
            {
                path: '',
                component: UserRedirectionComponent
            },
        ]
    }
];