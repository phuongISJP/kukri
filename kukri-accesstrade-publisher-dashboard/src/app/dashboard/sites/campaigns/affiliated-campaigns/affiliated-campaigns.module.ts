import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { PipesModule, BaseModule  } from '../../../../shared/modules';
import { AffiliatedCampaignsComponent } from './affiliated-campaigns.component';

@NgModule({
    imports: [
        BaseModule ,
        FormsModule,
        PipesModule
    ],
    declarations: [AffiliatedCampaignsComponent],
    exports: [AffiliatedCampaignsComponent]
})

export class AffiliatedCampaignsModule { }
