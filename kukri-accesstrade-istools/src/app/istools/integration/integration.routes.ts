import { Route } from "@angular/router";
import { IntegrationComponent } from "./integration.component";
import { AppflyerRoutes } from "./appflyer/appflyer.routes";

export const IntegrationRoutes: Route[] = [
    {
        path: 'integration',
        component: IntegrationComponent,
        children: [
            ...AppflyerRoutes
        ]
    }
]