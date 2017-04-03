import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { MonthlyReportComponent } from './monthly-report.component';
import { SingleAutocompleteModule, LoaderModule, DateRangePickerModule } from '../../../../shared/modules';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        LoaderModule,
        DateRangePickerModule],
    declarations: [MonthlyReportComponent],
    exports: [MonthlyReportComponent]
})

export class MonthlyReportModule {
}