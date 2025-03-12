import { Routes } from '@angular/router';
import { AddClicksForCampaignComponent } from './add-clicks-for-campaign.component';

export const AddClicksForCampaignRoutes: Routes = [
    {
        path: 'add-clicks',
        component: AddClicksForCampaignComponent,
        pathMatch: 'full'
    }
];
