import { NgModule } from '@angular/core';
import { RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe, CampaignSelectedPipe } from '../pipes';

@NgModule( {
    declarations: [RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe, CampaignSelectedPipe],
    exports: [RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe, CampaignSelectedPipe]
})

export class PipesModule { }