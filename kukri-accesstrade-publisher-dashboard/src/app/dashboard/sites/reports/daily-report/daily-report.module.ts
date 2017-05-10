import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { DailyReportComponent } from './daily-report.component';
import { SingleAutocompleteModule, BaseModule , DateRangePickerModule } from '../../../../shared/modules';
import {  LoadTranslateService} from '../../../../shared/services/load-translate/translate.service';

@NgModule( {
    imports: [
        BaseModule ,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        DateRangePickerModule],
    declarations: [DailyReportComponent],
    exports: [DailyReportComponent],
    providers:[LoadTranslateService]
})

export class DailyReportModule {
}
