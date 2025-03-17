import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import {
    AtPaginationModule,
    BaseModule,
    DirectivesModule,
    MaxLinesValidatorModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule,
    PipesModule,
    SingleAutocompleteModule
} from '../../../shared';
import { DailyReportComponent } from './daily-report.component';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        MultiSelectorModule,
        PipesModule,
        MultilineNumberValidatorModule,
        NgSelectModule,
        AtPaginationModule,
        DirectivesModule,
        MaxLinesValidatorModule
    ],
    declarations: [ DailyReportComponent ],
    exports: [ DailyReportComponent ]
})

export class DailyReportModule { }
