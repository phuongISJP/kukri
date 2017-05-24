import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ConversionReportComponent } from './conversion-report.component';
import { SingleAutocompleteModule, LoaderModule, DateRangePickerModule, PipesModule } from '../../../../shared/modules';
import { ThousandsSeparatorPipe } from '../../../../shared/pipes';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        DateRangePickerModule,
        LoaderModule,
        SingleAutocompleteModule,
        FormsModule,
        PipesModule],
    declarations: [ConversionReportComponent],
    exports: [ConversionReportComponent],
    providers: [ThousandsSeparatorPipe]
})

export class ConversionReportModule {
}
