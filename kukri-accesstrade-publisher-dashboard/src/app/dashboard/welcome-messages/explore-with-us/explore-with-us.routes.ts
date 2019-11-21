import { Route } from '@angular/router';

import { ExploreWithUsComponent } from "./explore-with-us.component";

export const ExploreWithUsRoutes: Route[] = [
    {
        path: 'explore-with-us',
        component: ExploreWithUsComponent,
        pathMatch: 'full'
    }
];