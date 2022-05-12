import { Routes } from '@angular/router';
import { CampaignsComponent } from './campaigns.component';
import { CampaignsListingRoutes } from './campaigns-listing/campaigns-listing.routes';
import { CampaignsDetailsComponent } from './campaigns-details/campaigns-details.component';
import { CreativeDetailsComponent } from './creative-details/creative-details.component';
import { AvailableCampaignsComponent } from './available-campaigns/available-campaigns.component'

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
                path: 'details/:id/:originTab',
                component: CampaignsDetailsComponent,
                pathMatch: 'full'
            },
            {
                path: 'available/:id/:name',
                component: AvailableCampaignsComponent,
                pathMatch: 'full'
            },
            {
                path: ':campaignId/:campaignStatus/creative/:creativeType',
                component: CreativeDetailsComponent,
                pathMatch: 'full'
            },
            ...CampaignsListingRoutes
        ]
    }
];
