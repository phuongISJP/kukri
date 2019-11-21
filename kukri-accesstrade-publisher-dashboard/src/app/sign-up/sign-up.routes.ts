import { Route } from '@angular/router';
import { SignUpComponent } from './sign-up.component';
import { QuickQuestionsRoutes } from './quick-questions/quick-questions.routes';

export const SignUpRoutes: Route[] = [
    {
        path: 'sign-up',
        children: [
                    {
                        path: '',
                        component: SignUpComponent,
                        pathMatch: 'full'
                    },
                    ...QuickQuestionsRoutes
         ]
    }
];