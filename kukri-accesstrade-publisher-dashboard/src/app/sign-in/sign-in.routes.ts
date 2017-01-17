import { Routes } from '@angular/router';
import { SignInComponent } from './sign-in.component';
import { ForgotPasswordRoutes } from './forgot-password/forgot-password.routes';

export const SignInRoutes: Routes = [
    {
        path: 'sign-in',
        children: [
            {
                path: '',
                component: SignInComponent
            },
            ...ForgotPasswordRoutes
        ]
    }
];