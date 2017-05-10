import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { ConversionReportComponent } from './conversion-report.component';
import { SingleAutocompleteModule, BaseModule , DateRangePickerModule } from '../../../../shared/modules';
import {LoadTranslateService} from "../../../../shared/services/load-translate/translate.service";

@NgModule({
    imports: [
        BaseModule,
        DateRangePickerModule,
        SingleAutocompleteModule,
        FormsModule,
        Ng2GoogleChartsModule
        ],
    declarations: [ConversionReportComponent],
    exports: [ConversionReportComponent],
    providers:[LoadTranslateService]
})

export class ConversionReportModule {
}
