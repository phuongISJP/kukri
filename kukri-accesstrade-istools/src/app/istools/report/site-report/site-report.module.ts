import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import {
    SingleAutocompleteModule,
    BaseModule,
    DateRangePickerModule,
    MultiSelectorModule,
    PipesModule
} from '../../../shared/modules';
import { SiteReportComponent } from "./site-report.component";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        DateRangePickerModule,
        MultiSelectorModule,
        PipesModule ],
    declarations: [ SiteReportComponent ],
    exports: [ SiteReportComponent ]
} )

export class SiteReportModule {
}