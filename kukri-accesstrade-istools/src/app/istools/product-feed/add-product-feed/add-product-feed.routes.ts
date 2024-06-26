import { Routes } from '@angular/router';
import { AddProductFeedComponent } from './add-product-feed.component';

export const AddProductFeedRoutes: Routes = [
    {
        path: ':campaignId/new',
        component: AddProductFeedComponent,
        pathMatch: 'full'
    }
];