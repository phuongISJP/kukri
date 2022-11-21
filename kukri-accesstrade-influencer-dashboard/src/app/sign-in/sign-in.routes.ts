import { AccesstradeComponent } from './accesstrade/accesstrade.component';
import { Routes } from '@angular/router';
import { SignInComponent } from './sign-in.component';
import { SingleSignOnRoutes } from './single-sign-on/single-sign-on.routes';

export const SignInRoutes: Routes = [
    {
        path: 'sign-in',
        children: [
            {
                path: '',
                component: SignInComponent
            },
            {
                path: 'accesstrade',
                component: AccesstradeComponent
            },
            ...SingleSignOnRoutes
        ]
    }
];