import { NgModule } from '@angular/core';
import { RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe, TaxLayerStatusIconClassPipe } from '../pipes';

@NgModule( {
    declarations: [RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe, TaxLayerStatusIconClassPipe],
    exports: [RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe, TaxLayerStatusIconClassPipe]
})

export class PipesModule { }