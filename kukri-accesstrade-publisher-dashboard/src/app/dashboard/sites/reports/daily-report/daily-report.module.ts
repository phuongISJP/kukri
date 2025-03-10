import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { DailyReportComponent } from './daily-report.component';
import {
    BaseModule,
    DateRangePickerModule,
    SingleAutocompleteModule,
    SingleSelectorModule
} from '../../../../shared/modules';
import { DirectivesModule } from "../../../../shared/modules";
import { NgxLoadingModule } from "ngx-loading";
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
        CustomDateRangePickerDirective,
        DateRangePickerDirective
    ],
    declarations: [DailyReportComponent],
    exports: [DailyReportComponent]
})

export class DailyReportModule {
}
