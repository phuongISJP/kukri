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
                path: 'detail/:campaignId',
                component: DetailsComponent,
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