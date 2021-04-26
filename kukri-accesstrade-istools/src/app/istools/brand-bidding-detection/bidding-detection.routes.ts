import { Routes } from "@angular/router";
import { BiddingDetectionComponent } from "./bidding-detection.component";
import { DetailsComponent } from "./details/details.component";
import { NewComponent } from "./new/new.component";
import { EditComponent } from "./edit/edit.component";

export const brandBiddingDetectionRoutes: Routes = [
    {
        path: 'brand-bidding-detection',
        component: BiddingDetectionComponent,
        children: [
            {
                path: 'detail/:campaignId',
                component: DetailsComponent,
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
