import { Routes } from '@angular/router';
import { CampaignClosureComponent } from './campaign-closure.component';

export const CampaignClosureRoutes: Routes = [
    {
        path: 'campaign-closure',
        component: CampaignClosureComponent,
        pathMatch: 'full'
    }
];