import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import {
    BaseModule,
    DirectivesModule,
    PipesModule,
    SingleAutocompleteModule
} from '../../../shared';
import { OnboardingEmailReportComponent } from './onboarding-email-report.component';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        SingleAutocompleteModule,
        Ng2GoogleChartsModule,
        PipesModule,
        NgSelectModule,
        DirectivesModule
    ],
    declarations: [OnboardingEmailReportComponent],
    exports: [OnboardingEmailReportComponent]
})

export class OnboardingEmailReportModule { }
