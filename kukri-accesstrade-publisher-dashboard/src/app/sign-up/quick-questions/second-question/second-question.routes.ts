import { Route } from '@angular/router';

import { SecondQuestionComponent } from "./second-question.component";

export const SecondQuestionRoutes: Route[] = [
    {
        path: 'second-question',
        component: SecondQuestionComponent,
        pathMatch: 'full'
    }
];