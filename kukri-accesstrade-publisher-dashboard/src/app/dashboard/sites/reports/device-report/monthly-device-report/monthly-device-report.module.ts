import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { MonthlyDeviceReportComponent } from './monthly-device-report.component';
import { SingleAutocompleteModule, BaseModule, DateRangePickerModule, SingleSelectorModule } from '../../../../../shared/modules';
import {DirectivesModule} from "../../../../../shared/modules/directives.module";
import {NgxLoadingModule} from "ngx-loading";
import { CommonModule } from "@angular/common";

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
        CommonModule
    ],
    declarations: [MonthlyDeviceReportComponent],
    exports: [MonthlyDeviceReportComponent]
})

export class MonthlyDeviceReportModule {
}