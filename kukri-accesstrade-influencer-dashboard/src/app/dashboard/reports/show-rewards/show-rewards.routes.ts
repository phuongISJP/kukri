import { Routes } from '@angular/router';
import { ShowRewardsComponent } from './show-rewards.component';

export const ShowRewardsRoutes: Routes = [
    {
        path: 'show-rewards',
        component: ShowRewardsComponent,
        pathMatch: 'full'
    }
];
