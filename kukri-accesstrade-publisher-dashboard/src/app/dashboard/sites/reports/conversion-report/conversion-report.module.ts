import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConversionReportComponent } from './conversion-report.component';
import { SingleAutocompleteModule, BaseModule, DateRangePickerModule, PipesModule } from '../../../../shared/modules';
import { ThousandsSeparatorPipe } from '../../../../shared/pipes';

@NgModule({
    imports: [
        BaseModule,
        DateRangePickerModule,
        SingleAutocompleteModule,
        FormsModule,
        PipesModule],
    declarations: [ConversionReportComponent],
    exports: [ConversionReportComponent],
    providers: [ThousandsSeparatorPipe]
})

export class ConversionReportModule {
}
