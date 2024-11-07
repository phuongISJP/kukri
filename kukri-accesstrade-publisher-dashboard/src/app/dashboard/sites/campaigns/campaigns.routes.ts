import { Routes } from '@angular/router';
import { CampaignsComponent } from './campaigns.component';
import { CampaignsListingRoutes } from './campaigns-listing/campaigns-listing.routes';
import { CampaignsDetailsComponent } from './campaigns-details';
import { AvailableCampaignsComponent } from './available-campaigns';
import { UpsizedRewardListComponent } from './campaigns-details';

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
            {
                path: 'details/:id',
                component: CampaignsDetailsComponent,
                pathMatch: 'full'
            },
            {
                path: 'details/:id/:originListTab',
                component: CampaignsDetailsComponent,
                pathMatch: 'full'
            },
            {
                path: 'details/:id/:originListTab/:tabIndex',
                component: CampaignsDetailsComponent,
                pathMatch: 'full'
            },
            {
                path: ':id/all-upsized-rewards',
                component: UpsizedRewardListComponent,
                pathMatch: 'full'
            },
            {
                path: 'available/:id/:name',
                component: AvailableCampaignsComponent,
                pathMatch: 'full'
            },
            ...CampaignsListingRoutes
        ]
    }
];
