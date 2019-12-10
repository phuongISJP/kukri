import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BaseModule , PipesModule } from '../../../../shared/modules';
import { RecommendedCampaignsComponent } from './recommended-campaigns.component';

@NgModule( {
    imports: [
        BaseModule ,
        FormsModule,
        PipesModule
    ],
    declarations: [RecommendedCampaignsComponent],
    exports: [RecommendedCampaignsComponent]
})

export class RecommendedCampaignsModule { }
