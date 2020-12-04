import { Routes } from "@angular/router";
import { IntegrationComponent } from "./integration.component";
import { AppsflyerRoutes } from "./appsflyer/appsflyer.routes";
import { InfluencersRoutes } from "./influencers/influencers.routes";

export const IntegrationRoutes: Routes = [
    {
        path: '',
        component: IntegrationComponent,
        children: [
            ...AppsflyerRoutes,
            ...InfluencersRoutes
        ]
    }
];