import { Routes } from '@angular/router';
import { ProductFeedListComponent } from './product-feed-list.component';

export const ProductFeedListRoutes: Routes = [
    {
        path: ':campaignId',
        component: ProductFeedListComponent,
        pathMatch: 'full'
    }
];