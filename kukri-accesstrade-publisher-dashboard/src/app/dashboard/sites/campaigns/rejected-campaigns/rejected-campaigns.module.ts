import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BaseModule, PipesModule } from '../../../../shared/modules';
import { RejectedCampaignsComponent } from './rejected-campaigns.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule
    ],
    declarations: [RejectedCampaignsComponent],
    exports: [RejectedCampaignsComponent]
})

export class RejectedCampaignsModule { }
