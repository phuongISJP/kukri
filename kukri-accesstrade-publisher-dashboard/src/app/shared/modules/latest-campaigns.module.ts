import { NgModule } from '@angular/core';
import {
    LatestCampaignsComponent
} from '../components';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { PipesModule } from "./pipes.module";

@NgModule({
    declarations: [LatestCampaignsComponent],
    imports: [
        CommonModule,
        RouterModule,
        TranslateModule,
        PipesModule
    ],
    exports: [LatestCampaignsComponent]
})
export class LatestCampaignsModule { }
