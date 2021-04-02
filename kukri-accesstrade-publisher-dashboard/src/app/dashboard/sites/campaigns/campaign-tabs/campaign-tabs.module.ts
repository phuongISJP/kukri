import { NgModule } from '@angular/core';

import { CampaignTabsComponent } from './campaign-tabs.component';
import { ShowCampaignDetailsModule } from './show-campaign-details/show-campaign-details.module';
import { ListBannersModule } from './list-banners/list-banners.module';
import { ListTextLinksModule } from './list-text-links/list-text-links.module';
import { ListCustomCreativesModule } from './list-custom-creatives/list-custom-creatives.module';
import { ShowProductFeedModule } from './show-product-feed/show-product-feed.module';
import { ShowSeoContentModule } from './show-seo-content/show-seo-content.module';
import { ShowQuickLinkModule } from './show-quick-link/show-quick-link.module';
import { BaseModule  } from '../../../../shared/modules';
import { ShowCampaignDetailsComponent } from './show-campaign-details/show-campaign-details.component';
import { ListBannersComponent } from './list-banners/list-banners.component';
import { ListTextLinksComponent } from './list-text-links/list-text-links.component';
import { ListCustomCreativesComponent } from './list-custom-creatives/list-custom-creatives.component';
import { ShowProductFeedComponent } from './show-product-feed/show-product-feed.component';
import { ShowSeoContentComponent } from './show-seo-content/show-seo-content.component';
import { ShowQuickLinkComponent } from './show-quick-link/show-quick-link.component';
import { PipesModule } from './../../../../shared/modules/pipes.module';

@NgModule({
    imports: [
        BaseModule ,
        ShowCampaignDetailsModule,
        ListBannersModule,
        ListTextLinksModule,
        ListCustomCreativesModule,
        ShowProductFeedModule,
        ShowSeoContentModule,
        ShowQuickLinkModule,
        PipesModule
    ],
    declarations: [CampaignTabsComponent],
    exports: [CampaignTabsComponent],
    entryComponents: [
        ShowCampaignDetailsComponent,
        ListBannersComponent,
        ListTextLinksComponent,
        ListCustomCreativesComponent,
        ShowProductFeedComponent,
        ShowSeoContentComponent,
        ShowQuickLinkComponent
    ]
})

export class CampaignTabsModule { }