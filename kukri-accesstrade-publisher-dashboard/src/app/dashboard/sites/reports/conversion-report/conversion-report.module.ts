import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConversionReportComponent } from './conversion-report.component';
import { SingleAutocompleteModule, BaseModule, DateRangePickerModule, PipesModule, SingleSelectorModule, MultiSelectorModule } from '../../../../shared/modules';
import { ThousandsSeparatorPipe } from '../../../../shared/pipes';
import { MatCheckboxModule, MatDialogModule } from '@angular/material';
import { ConversionDetailsComponent } from './conversion-details/conversion-details.component';
import { NgSelectModule } from "@ng-select/ng-select";

@NgModule({
    imports: [
        BaseModule,
        DateRangePickerModule,
        SingleAutocompleteModule,
        FormsModule,
        PipesModule,
        SingleSelectorModule,
        MultiSelectorModule,
        MatCheckboxModule,
        MatDialogModule,
        NgSelectModule
    ],
    entryComponents: [ConversionDetailsComponent],
    declarations: [ConversionReportComponent, ConversionDetailsComponent],
    exports: [ConversionReportComponent],
    providers: [ThousandsSeparatorPipe]
})

export class ConversionReportModule {
}
