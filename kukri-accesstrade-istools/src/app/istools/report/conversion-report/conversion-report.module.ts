import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    AtPaginationModule,
    BaseModule,
    DirectivesModule,
    MaxLinesValidatorModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule,
    PipesModule,
    SingleAutocompleteModule,
} from '../../../shared';
import { ConversionReportComponent } from './conversion-report.component';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        SingleAutocompleteModule,
        DirectivesModule,
        MultiSelectorModule,
        PipesModule,
        MultilineNumberValidatorModule,
        NgSelectModule,
        AtPaginationModule,
        MaxLinesValidatorModule
    ],
    providers: [],
    declarations: [ ConversionReportComponent ]
})

export class ConversionReportModule { }
