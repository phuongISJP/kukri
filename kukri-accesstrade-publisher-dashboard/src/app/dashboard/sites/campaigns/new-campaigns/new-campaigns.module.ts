import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { LoaderModule, PipesModule } from '../../../../shared/modules';
import { NewCampaignsComponent } from './new-campaigns.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LoaderModule,
        PipesModule
    ],
    declarations: [NewCampaignsComponent],
    exports: [NewCampaignsComponent]
})

export class NewCampaignsModule { }
