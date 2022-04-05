import { Routes } from '@angular/router';
import { CampaignsComponent } from './campaigns.component';
import { CampaignsListingRoutes } from './campaigns-listing/campaigns-listing.routes';

export const CampaignsRoutes: Routes = [
    {
        path: 'campaigns',
        component: CampaignsComponent,
        children: [
            {
                path: '',
                redirectTo: 'new',
                pathMatch: 'full'
            },
            ...CampaignsListingRoutes
        ]
    }
];
