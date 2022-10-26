import { Route } from '@angular/router';
import { BrandBiddingKeywordsComponent } from './brand-bidding-keywords.component';

export const BrandBiddingKeywordsRoutes: Route[] = [
    {
        path: 'dashboard/sites/campaigns/brand-bidding/details/:id',
        component: BrandBiddingKeywordsComponent,
        pathMatch: 'full'
    }
];