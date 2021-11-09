import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EditModule } from "./edit/edit.module";
import { DetailsModule } from "./details/";
import { BaseModule } from "../../shared/modules/base.module";
import { MultiSelectorModule } from '../../shared/modules';
import { RouterModule } from "@angular/router";
import { BiddingDetectionComponent } from "./bidding-detection.component";
import { NewModule } from "./new/new.module";

@NgModule( {
    declarations: [BiddingDetectionComponent],
    exports: [BiddingDetectionComponent],
    imports: [
        BaseModule,
        CommonModule,
        DetailsModule,
        EditModule,
        MultiSelectorModule,
        NewModule,
        RouterModule
    ]
} )
export class BiddingDetectionModule {
}
