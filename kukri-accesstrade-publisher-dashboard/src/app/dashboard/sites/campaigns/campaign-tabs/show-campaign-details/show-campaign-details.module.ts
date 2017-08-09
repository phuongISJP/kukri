import { NgModule } from '@angular/core';
import { BaseModule , PipesModule } from '../../../../../shared/modules';

import { ShowCampaignDetailsComponent } from './show-campaign-details.component';

@NgModule( {
    imports: [
        BaseModule ,
        PipesModule
    ],
    declarations: [ShowCampaignDetailsComponent],
    exports: [ShowCampaignDetailsComponent]
})

export class ShowCampaignDetailsModule { }