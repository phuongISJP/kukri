import { Routes } from "@angular/router";
import { CampaignSettingComponent } from "./campaign-setting.component";
import { DetailsComponent } from "./details/details.component";
import { EditComponent } from "./edit/edit.component";

export const CampaignSettingRoutes: Routes = [
    {
        path: 'campaign-setting',
        component: CampaignSettingComponent,
        children: [
            {
                path: 'detail',
                component: DetailsComponent,
                pathMatch: 'full'
            },
            {
                path: 'edit',
                component: EditComponent,
                pathMatch: 'full'
            }
        ]
    }
];