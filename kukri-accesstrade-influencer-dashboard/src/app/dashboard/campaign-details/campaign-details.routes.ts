import { Routes } from '@angular/router';
import { CampaignDetailsComponent } from './campaign-details.component';

export const CampaignDetailsRoutes: Routes = [

    {
        path: ':campaignId/campaign-details',
        component: CampaignDetailsComponent,
        pathMatch: 'full'
    }
];
