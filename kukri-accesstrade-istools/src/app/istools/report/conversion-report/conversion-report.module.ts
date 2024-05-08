import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SingleAutocompleteModule, BaseModule, DateRangePickerModule, MultiSelectorModule, PipesModule, MultilineNumberValidatorModule } from '../../../shared/modules';
import { ConversionReportComponent } from './conversion-report.component';
import { NgSelectModule } from "@ng-select/ng-select";
@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        SingleAutocompleteModule,
        DateRangePickerModule,
        MultiSelectorModule,
        PipesModule,
        MultilineNumberValidatorModule,
        NgSelectModule
    ],
    providers: [],
    declarations: [ ConversionReportComponent ]
})

export class ConversionReportModule { }