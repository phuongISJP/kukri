import { Routes } from "@angular/router";
import { SettingsComponent } from "./settings.component";
import { DetailComponent } from "./detail/detail.component";
import { NewComponent } from "./new/new.component";
import { EditComponent } from "./edit/edit.component";

export const SettingsRoutes: Routes = [
    {
        path: 'settings',
        component: SettingsComponent,
        children: [
            {
                path: 'detail/:campaignId',
                component: DetailComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/:campaignId',
                component: NewComponent,
                pathMatch: 'full'
            },
            {
                path: 'edit/:campaignId',
                component: EditComponent,
                pathMatch: 'full'
            }
        ]
    }
];