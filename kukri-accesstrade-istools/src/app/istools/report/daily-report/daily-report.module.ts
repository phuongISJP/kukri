import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import {
    SingleAutocompleteModule,
    BaseModule,
    DateRangePickerModule,
    MultiSelectorModule,
    PipesModule,
    MultilineNumberValidatorModule,
    AtPaginationModule
} from '../../../shared/modules';
import { DailyReportComponent } from './daily-report.component';
import { NgSelectModule } from "@ng-select/ng-select";
@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        DateRangePickerModule,
        MultiSelectorModule,
        PipesModule,
        MultilineNumberValidatorModule,
        NgSelectModule,
        AtPaginationModule
    ],
    declarations: [ DailyReportComponent ],
    exports: [ DailyReportComponent ]
})

export class DailyReportModule { }
