import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import { BaseModule } from "../../../shared/modules/base.module";
import { CampaignSettingComponent } from "./campaign-setting.component";
import { EditModule } from './edit/edit.module';
import { DetailsModule } from "./details/details.module";

@NgModule( {
    declarations: [CampaignSettingComponent],
    imports: [
        RouterModule,
        CommonModule,
        BaseModule,
        DetailsModule,
        EditModule,
    ],
    exports: [CampaignSettingComponent]
} )
export class CampaignSettingModule {
}
