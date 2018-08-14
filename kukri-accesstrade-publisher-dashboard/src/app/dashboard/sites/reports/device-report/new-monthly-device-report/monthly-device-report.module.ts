import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { NewMonthlyDeviceReportComponent } from './monthly-device-report.component';
import { SingleAutocompleteModule, BaseModule, DateRangePickerModule } from '../../../../../shared/modules';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        DateRangePickerModule],
    declarations: [NewMonthlyDeviceReportComponent],
    exports: [NewMonthlyDeviceReportComponent]
})

export class NewMonthlyDeviceReportModule {
}