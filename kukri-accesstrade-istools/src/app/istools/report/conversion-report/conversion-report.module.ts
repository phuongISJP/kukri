import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SingleAutocompleteModule, BaseModule, DateRangePickerModule, MultiSelectorModule, PipesModule } from '../../../shared/modules';
import { ConversionReportComponent } from './conversion-report.component';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        SingleAutocompleteModule,
        DateRangePickerModule,
        MultiSelectorModule,
        PipesModule],
    providers: [],
    declarations: [ ConversionReportComponent ]
})

export class ConversionReportModule { }