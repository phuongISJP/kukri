import { NgModule } from '@angular/core';
import {
    RecommendedCampaignListComponent
} from '../components';
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { RouterModule } from "@angular/router";
import { PipesModule } from "./pipes.module";
import { LoaderModule } from "./loader.module";

@NgModule({
    declarations: [RecommendedCampaignListComponent],
    imports: [
        CommonModule,
        TranslateModule,
        RouterModule,
        PipesModule,
        LoaderModule
    ],
    exports: [RecommendedCampaignListComponent]
})
export class MiniCampaignListModule { }
