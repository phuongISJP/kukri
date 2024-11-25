import { Routes } from '@angular/router';
import { CampaignsListingComponent } from './campaigns-listing.component';
import { RecommendedCampaignsComponent } from './recommended-campaigns';
import { AvailableCampaignsComponent } from './available-campaigns';
import { AppliedCampaignsComponent } from './applied-campaigns';
import { AffiliatedCampaignsComponent } from './affiliated-campaigns';
import { RejectedCampaignsComponent } from './rejected-campaigns';
import { PausedCampaignsComponent } from './paused-campaigns';
import { TerminatedCampaignsComponent } from './terminated-campaigns';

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
