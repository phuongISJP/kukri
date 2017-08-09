import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BaseModule , PipesModule } from '../../../../shared/modules';
import { AvailableCampaignsComponent } from './available-campaigns.component';

@NgModule( {
    imports: [
        BaseModule ,
        FormsModule,
        PipesModule
    ],
    declarations: [AvailableCampaignsComponent],
    exports: [AvailableCampaignsComponent]
})

export class AvailableCampaignsModule { }
