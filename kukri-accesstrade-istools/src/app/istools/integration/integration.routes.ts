import { Route } from "@angular/router";
import { IntegrationComponent } from "./integration.component";
import { AppsflyerRoutes } from "./appsflyer/appsflyer.routes";

export const IntegrationRoutes: Route[] = [
    {
        path: 'integration',
        component: IntegrationComponent,
        children: [
            ...AppsflyerRoutes
        ]
    }
];