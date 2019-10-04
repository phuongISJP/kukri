import { NgModule } from '@angular/core';
import { BaseModule , PipesModule } from '../../../../../shared/modules';
import { ClipModule } from 'ng2-clip';

import { ShowCampaignDetailsComponent } from './show-campaign-details.component';

@NgModule( {
    imports: [
        BaseModule ,
        PipesModule ,
        ClipModule
    ],
    declarations: [ShowCampaignDetailsComponent],
    exports: [ShowCampaignDetailsComponent]
})

export class ShowCampaignDetailsModule { }