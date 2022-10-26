import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import { BaseModule } from "../../shared/modules/base.module";
import { FeaturedCampaignComponent } from './featured-campaign.component';
import { DetailsModule } from "./details/details.module";
import { EditModule } from "./edit/edit.module";

@NgModule( {
    declarations: [FeaturedCampaignComponent],
    exports: [FeaturedCampaignComponent],
    imports: [
        BaseModule,
        CommonModule,
        RouterModule,
        DetailsModule,
        EditModule
    ]
})
export class FeaturedCampaignModule { }