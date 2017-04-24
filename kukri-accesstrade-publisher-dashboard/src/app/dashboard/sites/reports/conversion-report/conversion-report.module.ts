import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { ConversionReportComponent } from './conversion-report.component';
import { SingleAutocompleteModule, LoaderModule, DateRangePickerModule } from '../../../../shared/modules';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        DateRangePickerModule,
        LoaderModule,
        SingleAutocompleteModule,
        FormsModule,
        Ng2GoogleChartsModule
        ],
    declarations: [ConversionReportComponent],
    exports: [ConversionReportComponent]
})

export class ConversionReportModule {
}
