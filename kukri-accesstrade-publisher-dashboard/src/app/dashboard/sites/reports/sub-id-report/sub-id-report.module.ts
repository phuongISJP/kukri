import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Ng2GoogleChartsModule } from "ng2-google-charts";
import { BaseModule, DateRangePickerModule, SingleAutocompleteModule, SingleSelectorModule } from "src/app/shared/modules";
import { SubIdReportComponent } from "./sub-id-report.component";
import {DirectivesModule} from "../../../../shared/modules/directives.module";
import {NgxLoadingModule} from "ngx-loading";
import { CommonModule } from "@angular/common";
@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        SingleSelectorModule,
        DateRangePickerModule,
        DirectivesModule,
        NgxLoadingModule,
        CommonModule
    ],
    declarations: [SubIdReportComponent],
})
export class SubIdReportModule {}