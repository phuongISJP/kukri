import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoaderModule } from '../../../../../shared/modules';

import { ShowCampaignDetailsComponent } from './show-campaign-details.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule
    ],
    declarations: [ShowCampaignDetailsComponent],
    exports: [ShowCampaignDetailsComponent]
})

export class ShowCampaignDetailsModule { }