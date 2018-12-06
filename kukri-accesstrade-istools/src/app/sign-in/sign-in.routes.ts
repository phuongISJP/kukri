import { Routes } from '@angular/router';
import { SignInComponent } from './sign-in.component';
import { SuperSignInRoutes } from './super-sign-in/super-sign-in.routes';

export const SignInRoutes: Routes = [
    {
        path: 'sign-in',
        children: [
            {
                path: '',
                component: SignInComponent
            },
            ...SuperSignInRoutes,
        ]
    }
];