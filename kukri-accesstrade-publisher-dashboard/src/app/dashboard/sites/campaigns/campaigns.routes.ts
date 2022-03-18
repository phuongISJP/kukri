import { Routes } from '@angular/router';
import { CampaignsComponent } from './campaigns.component';
import { CampaignAdvancedSearchComponent } from './campaign-advanced-search/campaign-advanced-search.component';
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
            ...CampaignsListingRoutes
        ]
    }
];
