import { Routes } from "@angular/router";
import { InfluencersComponent } from "./influencers.component";
import { SettingsRoutes } from "./settings/settings.routes";

export const InfluencersRoutes: Routes = [
    {
        path: 'influencers',
        component: InfluencersComponent,
        children: [
            ...SettingsRoutes
        ]
    }
];