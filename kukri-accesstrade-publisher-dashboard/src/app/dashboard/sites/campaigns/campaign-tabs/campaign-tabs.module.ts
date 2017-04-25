import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { CampaignTabsComponent } from './campaign-tabs.component';
import { ShowCampaignDetailsModule } from './show-campaign-details/show-campaign-details.module';
import { ListBannersModule } from './list-banners/list-banners.module';
import { ListTextLinksModule } from './list-text-links/list-text-links.module';
import { ListCustomCreativesModule } from './list-custom-creatives/list-custom-creatives.module';
import { ShowProductFeedModule } from './show-product-feed/show-product-feed.module';
import { ShowSeoContentModule } from './show-seo-content/show-seo-content.module';
import { LoaderModule } from '../../../../shared/modules';
import { ShowCampaignDetailsComponent } from './show-campaign-details/show-campaign-details.component';
import { ListBannersComponent } from './list-banners/list-banners.component';
import { ListTextLinksComponent } from './list-text-links/list-text-links.component';
import { ListCustomCreativesComponent } from './list-custom-creatives/list-custom-creatives.component';
import { ShowProductFeedComponent } from './show-product-feed/show-product-feed.component';
import { ShowSeoContentComponent } from './show-seo-content/show-seo-content.component';


@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule,
        ShowCampaignDetailsModule,
        ListBannersModule,
        ListTextLinksModule,
        ListCustomCreativesModule,
        ShowProductFeedModule,
        ShowSeoContentModule
    ],
    declarations: [CampaignTabsComponent],
    exports: [CampaignTabsComponent],
    entryComponents: [
        ShowCampaignDetailsComponent,
        ListBannersComponent,
        ListTextLinksComponent,
        ListCustomCreativesComponent,
        ShowProductFeedComponent,
        ShowSeoContentComponent
    ]
})

export class CampaignTabsModule { }