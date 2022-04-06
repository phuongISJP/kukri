import { Routes } from '@angular/router';
import { CampaignsListingComponent } from './campaigns-listing.component';
import { RecommendedCampaignsComponent } from './recommended-campaigns/recommended-campaigns.component';
import { AvailableCampaignsComponent } from './available-campaigns/available-campaigns.component';
import { AppliedCampaignsComponent } from './applied-campaigns/applied-campaigns.component';
import { AffiliatedCampaignsComponent } from './affiliated-campaigns/affiliated-campaigns.component';
import { RejectedCampaignsComponent } from './rejected-campaigns/rejected-campaigns.component';
import { PausedCampaignsComponent } from './paused-campaigns/paused-campaigns.component';
import { TerminatedCampaignsComponent } from './terminated-campaigns/terminated-campaigns.component';

export const CampaignsListingRoutes: Routes = [
    {
        path: 'listing',
        component: CampaignsListingComponent,
        children: [
            {
                path: 'recommended',
                component: RecommendedCampaignsComponent,
                pathMatch: 'full'
            },
            {
                path: 'available',
                component: AvailableCampaignsComponent,
                pathMatch: 'full'
            },
            {
                path: 'applied',
                component: AppliedCampaignsComponent,
                pathMatch: 'full'
            },
            {
                path: 'affiliated',
                component: AffiliatedCampaignsComponent,
                pathMatch: 'full'
            },
            {
                path: 'rejected',
                component: RejectedCampaignsComponent,
                pathMatch: 'full'
            },
            {
                path: 'paused',
                component: PausedCampaignsComponent,
                pathMatch: 'full'
            },
            {
                path: 'terminated',
                component: TerminatedCampaignsComponent,
                pathMatch: 'full'
            }
       ]
    }
];
