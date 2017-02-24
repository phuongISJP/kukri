import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { LoaderModule } from '../../../../shared/modules';
import { AppliedCampaignsComponent } from './applied-campaigns.component';
import { ItemNamesPipe, RewardsPipe, CampaignFilterPipe } from '../../../../shared/pipes';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LoaderModule
    ],
    declarations: [AppliedCampaignsComponent, ItemNamesPipe, RewardsPipe, CampaignFilterPipe],
    exports: [AppliedCampaignsComponent]
})

export class AppliedCampaignsModule {
}
