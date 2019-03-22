import { Route } from '@angular/router';
import { TestComponent } from './sign-up.component';

export const TestRoutes: Route[] = [
    {
        path: 'test',
        children: [
                    {
                        path: '',
                        component: TestComponent,
                        pathMatch: 'full'
                    }
         ]
    }
];