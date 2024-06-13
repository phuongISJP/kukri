import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SingleAutocompleteModule, BaseModule, DateRangePickerModule, MultiSelectorModule, PipesModule, MultilineNumberValidatorModule } from '../../../shared/modules';
import { NewConversionReportComponent } from './new-conversion-report.component';
@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        SingleAutocompleteModule,
        DateRangePickerModule,
        MultiSelectorModule,
        PipesModule,
        MultilineNumberValidatorModule],
    providers: [],
    declarations: [ NewConversionReportComponent ]
})

export class NewConversionReportModule { }