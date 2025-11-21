import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import {
    BaseModule,
    DateRangePickerModule,
    SingleAutocompleteModule,
    SingleSelectorModule
} from '../../../shared/modules';
import { RefereeReportComponent } from './referee-report.component';
import { DirectivesModule } from '../../../shared/modules';
import {
    CustomDateRangePickerDirective,
    DateRangePickerDirective
} from "../../../shared/directives/daterangepicker";

@NgModule({
    imports: [
        BaseModule,
        DateRangePickerModule,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        SingleSelectorModule,
        DirectivesModule,
        CustomDateRangePickerDirective,
        DateRangePickerDirective,
    ],
    declarations: [RefereeReportComponent],
    exports: [RefereeReportComponent]
})

export class RefereeReportModule { }
