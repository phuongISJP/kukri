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
                path: 'detail/:countryCode',
                component: DetailsComponent,
                pathMatch: 'full'
            },
            {
                path: 'edit/:countryCode',
                component: EditComponent,
                pathMatch: 'full'
            }
        ]
    }
];