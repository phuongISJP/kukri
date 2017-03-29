import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { DateRangePickerDirective } from 'angular2-daterangepicker';
import { CustomReportComponent } from './custom-report.component';
import { SingleAutocompleteModule, LoaderModule } from '../../../../shared/modules';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        LoaderModule],
    declarations: [CustomReportComponent, DateRangePickerDirective],
    exports: [CustomReportComponent]
})

export class CustomReportModule {
}
