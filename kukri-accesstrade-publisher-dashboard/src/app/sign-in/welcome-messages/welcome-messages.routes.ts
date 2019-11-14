import { Route } from '@angular/router';
import { JoinUsRoutes } from "./join-us/join-us.routes";
import { ExploreWithUsRoutes } from "./explore-with-us/explore-with-us.routes"
import { WelcomeMessagesComponent } from './welcome-messages.component';

export const WelcomeMessagesRoutes: Route[] = [
    {
        path: 'welcome-messages',
        component: WelcomeMessagesComponent,
        children: [
            ...JoinUsRoutes,
            ...ExploreWithUsRoutes
        ]
    }
];