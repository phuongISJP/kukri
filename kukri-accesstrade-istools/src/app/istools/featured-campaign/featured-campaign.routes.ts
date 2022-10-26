import { Routes } from "@angular/router";
import { FeaturedCampaignComponent } from "./featured-campaign.component";
import { DetailsComponent } from "./details/details.component";
import { EditComponent } from "./edit/edit.component";

export const FeaturedCampaignRoutes: Routes = [
    {
        path: 'featured-campaign',
        component: FeaturedCampaignComponent,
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