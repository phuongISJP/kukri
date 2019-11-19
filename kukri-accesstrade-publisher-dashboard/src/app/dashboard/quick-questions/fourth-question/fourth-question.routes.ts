import { Route } from '@angular/router';

import { FourthQuestionComponent } from "./fourth-question.component";

export const FourthQuestionRoutes: Route[] = [
    {
        path: 'fourth-question',
        component: FourthQuestionComponent,
        pathMatch: 'full'
    }
];