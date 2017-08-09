import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BaseModule , PipesModule } from '../../../../shared/modules';
import { AppliedCampaignsComponent } from './applied-campaigns.component';

@NgModule({
    imports: [
        BaseModule ,
        FormsModule,
        PipesModule
    ],
    declarations: [AppliedCampaignsComponent],
    exports: [AppliedCampaignsComponent]
})

export class AppliedCampaignsModule {
}
