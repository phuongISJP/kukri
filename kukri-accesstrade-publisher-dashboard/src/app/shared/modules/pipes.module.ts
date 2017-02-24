import { NgModule } from '@angular/core';
import { RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe } from '../pipes';

@NgModule( {
    declarations: [RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe],
    exports: [RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe]
})

export class PipesModule { }