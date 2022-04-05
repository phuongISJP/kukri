import { Routes } from '@angular/router';
import { CampaignsComponent } from './campaigns.component';
import { CampaignAdvancedSearchComponent } from './campaign-advanced-search/campaign-advanced-search.component';
import { CampaignsListingComponent } from './campaigns-listing/campaigns-listing.component';
import { CampaignsDetailsComponent } from './campaigns-details/campaigns-details.component';
import { AvailableCampaignsComponent } from './available-campaigns/available-campaigns.component';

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
                path: 'search',
                component: CampaignAdvancedSearchComponent,
                pathMatch: 'full'
            },
            {
                path: 'search/:id/:name',
                component: CampaignAdvancedSearchComponent,
                pathMatch: 'full'
            },
            {
                path: 'search/:id/:name/:tab',
                component: CampaignAdvancedSearchComponent,
                pathMatch: 'full'
            },
            {
                path: 'details/:id',
                component: CampaignsDetailsComponent,
                pathMatch: 'full'
            },
            {
                path: 'details/:id/:tab',
                component: CampaignsDetailsComponent,
                pathMatch: 'full'
            },
            {
                path: 'listing',
                component: CampaignsListingComponent,
                pathMatch: 'full'
            },
            {
                path: 'listing/:tab',
                component: CampaignsListingComponent,
                pathMatch: 'full'
            },
            {
                path: 'available/:id/:name',
                component: AvailableCampaignsComponent,
                pathMatch: 'full'
            }
        ]
    }
];
