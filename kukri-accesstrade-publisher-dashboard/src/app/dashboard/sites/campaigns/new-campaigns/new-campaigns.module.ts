import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BaseModule , PipesModule } from '../../../../shared/modules';
import { NewCampaignsComponent } from './new-campaigns.component';

@NgModule( {
    imports: [
        BaseModule ,
        FormsModule,
        PipesModule
    ],
    declarations: [NewCampaignsComponent],
    exports: [NewCampaignsComponent]
})

export class NewCampaignsModule { }
