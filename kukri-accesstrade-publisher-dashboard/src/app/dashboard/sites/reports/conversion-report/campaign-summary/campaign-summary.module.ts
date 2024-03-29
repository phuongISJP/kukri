import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { AtPaginationModule, BaseModule, PipesModule, SingleSelectorModule } from "src/app/shared/modules";
import { CampaignSummaryComponent } from "./campaign-summary.component";
import { MatCheckboxModule } from "@angular/material";
import { FormsModule } from "@angular/forms";
import { NgxLoadingModule } from "ngx-loading";
import { DirectivesModule } from "../../../../../shared/modules/directives.module";

@NgModule({
    declarations: [CampaignSummaryComponent],
    exports: [CampaignSummaryComponent],
    imports: [
        BaseModule,
        FormsModule,
        BrowserModule,
        MatCheckboxModule,
        SingleSelectorModule,
        PipesModule,
        NgxLoadingModule,
        AtPaginationModule,
        DirectivesModule
    ]
})
export class CampaignSummaryModule {
}
