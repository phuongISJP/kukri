import { Route } from '@angular/router';

import { ThirdQuestionComponent } from "./third-question.component";

export const ThirdQuestionRoutes: Route[] = [
    {
        path: 'third-question',
        component: ThirdQuestionComponent,
        pathMatch: 'full'
    }
];