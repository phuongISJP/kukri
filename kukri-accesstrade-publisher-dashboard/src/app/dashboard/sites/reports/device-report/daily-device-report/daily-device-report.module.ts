import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { DailyDeviceReportComponent } from './daily-device-report.component';
import { SingleAutocompleteModule, BaseModule , DateRangePickerModule, SingleSelectorModule } from '../../../../../shared/modules';

@NgModule( {
    imports: [
        BaseModule ,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        DateRangePickerModule,
        SingleSelectorModule],
    declarations: [DailyDeviceReportComponent],
    exports: [DailyDeviceReportComponent]
})

export class DailyDeviceReportModule {
}