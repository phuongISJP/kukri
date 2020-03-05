import { Routes } from '@angular/router';
import { SignInComponent } from './sign-in.component';

export const SignInRoutes: Routes = [
    {
        path: 'sign-in',
        children: [
            {
                path: '',
                component: SignInComponent
            },
        ]
    }
];