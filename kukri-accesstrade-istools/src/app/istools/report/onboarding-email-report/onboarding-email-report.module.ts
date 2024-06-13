import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { SingleAutocompleteModule, BaseModule, DateRangePickerModule, PipesModule } from '../../../shared/modules';

import { OnboardingEmailReportComponent } from './onboarding-email-report.component';
import { NgSelectModule } from "@ng-select/ng-select";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        SingleAutocompleteModule,
        Ng2GoogleChartsModule,
        DateRangePickerModule,
        PipesModule,
        NgSelectModule
    ],
    declarations: [OnboardingEmailReportComponent],
    exports: [OnboardingEmailReportComponent]
})

export class OnboardingEmailReportModule { }