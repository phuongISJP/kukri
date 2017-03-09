import { Routes } from '@angular/router';
import { CampaignTabsComponent } from './campaign-tabs.component';
import { ShowCampaignDetailsComponent } from './show-campaign-details/show-campaign-details.component';
import { ListBannersComponent } from './list-banners/list-banners.component';
import { ListTextLinksComponent } from './list-text-links/list-text-links.component';
import { ListCustomCreativesComponent } from './list-custom-creatives/list-custom-creatives.component';
import { ShowProductFeedComponent } from './show-product-feed/show-product-feed.component';
import { ShowSeoContentComponent } from './show-seo-content/show-seo-content.component';

export const CampaignTabsRoutes: Routes = [
    {
        path: ':campaignId/tabs',
        component: CampaignTabsComponent,
        children: [
            {
                path: 'details',
                component: ShowCampaignDetailsComponent,
                pathMatch: 'full'
            },
            {
                path: 'banners',
                component: ListBannersComponent,
                pathMatch: 'full'
            },
            {
                path: 'text-links',
                component: ListTextLinksComponent,
                pathMatch: 'full'
            },
            {
                path: 'custom-creatives',
                component: ListCustomCreativesComponent,
                pathMatch: 'full'
            },
            {
                path: 'product-feed',
                component: ShowProductFeedComponent,
                pathMatch: 'full'
            },
            {
                path: 'seo-content',
                component: ShowSeoContentComponent,
                pathMatch: 'full'
            }
        ]
    }
];
