import { NgModule } from '@angular/core';
import { RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe, CampaignSelectedPipe, TaxLayerStatusIconClassPipe } from '../pipes';

@NgModule( {
    declarations: [RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe, CampaignSelectedPipe, TaxLayerStatusIconClassPipe],
    exports: [RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe, CampaignSelectedPipe, TaxLayerStatusIconClassPipe]
})

export class PipesModule { }