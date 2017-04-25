import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { LoaderModule, PipesModule } from '../../../../shared/modules';
import { AffiliatedCampaignsComponent } from './affiliated-campaigns.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LoaderModule,
        PipesModule
    ],
    declarations: [AffiliatedCampaignsComponent],
    exports: [AffiliatedCampaignsComponent]
})

export class AffiliatedCampaignsModule { }
