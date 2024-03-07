import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { DailyCreativeReportComponent } from './daily-creative-report.component';
import { SingleAutocompleteModule, BaseModule , DateRangePickerModule, SingleSelectorModule } from '../../../../shared/modules';
import {DirectivesModule} from "../../../../shared/modules/directives.module";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        DateRangePickerModule,
        SingleSelectorModule,
        DirectivesModule
    ],
    declarations: [DailyCreativeReportComponent],
    exports: [DailyCreativeReportComponent]
})

export class DailyCreativeReportModule {
}
