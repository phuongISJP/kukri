import { Route } from '@angular/router';

import { FirstQuestionComponent } from "./first-question.component";

export const FirstQuestionRoutes: Route[] = [
    {
        path: 'first-question',
        component: FirstQuestionComponent,
        pathMatch: 'full'
    }
];