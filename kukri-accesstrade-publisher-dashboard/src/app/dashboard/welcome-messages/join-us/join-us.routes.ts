import { Route } from '@angular/router';

import { JoinUsComponent } from "./join-us.component";

export const JoinUsRoutes: Route[] = [
    {
        path: 'join-us',
        component: JoinUsComponent,
        pathMatch: 'full'
    }
];