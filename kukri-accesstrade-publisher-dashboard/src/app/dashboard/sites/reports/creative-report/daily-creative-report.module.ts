import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { DailyCreativeReportComponent } from './daily-creative-report.component';
import {
    BaseModule,
    DateRangePickerModule,
    DirectivesModule,
    SingleAutocompleteModule,
    SingleSelectorModule
} from '../../../../shared/modules';
import { NgxLoadingModule } from "ngx-loading";
import { CommonModule } from "@angular/common";
import {
    CustomDateRangePickerDirective,
    DateRangePickerDirective
} from "../../../../shared/directives/daterangepicker";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        DateRangePickerModule,
        SingleSelectorModule,
        DirectivesModule,
        NgxLoadingModule,
        CommonModule,
        DateRangePickerDirective,
        CustomDateRangePickerDirective
    ],
    declarations: [DailyCreativeReportComponent],
    exports: [DailyCreativeReportComponent]
})

export class DailyCreativeReportModule {
}
