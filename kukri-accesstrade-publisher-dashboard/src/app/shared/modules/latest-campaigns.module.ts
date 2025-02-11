import { NgModule } from '@angular/core';
import {
    LatestCampaignsComponent
} from '../components';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { PipesModule } from "./pipes.module";
import { PagingControllerModule } from "./paging-controller.module";

@NgModule({
    declarations: [LatestCampaignsComponent],
    imports: [
        CommonModule,
        RouterModule,
        TranslateModule.forRoot(),
        PipesModule,
        PagingControllerModule
    ],
    exports: [LatestCampaignsComponent]
})
export class LatestCampaignsModule { }
