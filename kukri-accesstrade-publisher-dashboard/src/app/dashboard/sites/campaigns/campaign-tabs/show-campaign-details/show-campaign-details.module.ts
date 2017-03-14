import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoaderModule, PipesModule } from '../../../../../shared/modules';

import { ShowCampaignDetailsComponent } from './show-campaign-details.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule,
        PipesModule
    ],
    declarations: [ShowCampaignDetailsComponent],
    exports: [ShowCampaignDetailsComponent]
})

export class ShowCampaignDetailsModule { }