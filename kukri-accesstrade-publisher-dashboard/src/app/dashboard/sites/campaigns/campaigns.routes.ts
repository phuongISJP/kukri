import { Routes } from '@angular/router';
import { CampaignsComponent } from './campaigns.component';
import { AvailableCampaignsComponent } from './available-campaigns/available-campaigns.component';
import { AppliedCampaignsComponent } from './applied-campaigns/applied-campaigns.component';
import { RejectedCampaignsComponent } from './rejected-campaigns/rejected-campaigns.component';
import { CampaignAdvancedSearchComponent } from './campaign-advanced-search/campaign-advanced-search.component';
import { RecommendedCampaignsComponent } from './recommended-campaigns/recommended-campaigns.component';
import { CampaignsListingComponent } from './campaigns-listing/campaigns-listing.component';
import { CampaignsDetailsComponent } from './campaigns-details/campaigns-details.component';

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
                path: 'available',
                component: AvailableCampaignsComponent,
                pathMatch: 'full'
            },
            {
                path: 'available/:id/:name',
                component: AvailableCampaignsComponent,
                pathMatch: 'full'
            },
            {
                path: 'applied',
                component: AppliedCampaignsComponent,
                pathMatch: 'full'
            },
            {
                path: 'rejected',
                component: RejectedCampaignsComponent,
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
                path: 'recommended',
                component: RecommendedCampaignsComponent,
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
                path: 'details/:id',
                component: CampaignsDetailsComponent,
                pathMatch: 'full'
            }
        ]
    }
];
