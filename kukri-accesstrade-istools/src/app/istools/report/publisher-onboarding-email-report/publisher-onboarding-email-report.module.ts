import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { SingleAutocompleteModule, BaseModule, DateRangePickerModule, PipesModule } from '../../../shared/modules';

import { PublisherOnboardingEmailReportComponent } from './publisher-onboarding-email-report.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        SingleAutocompleteModule,
        Ng2GoogleChartsModule,
        DateRangePickerModule,
        PipesModule
    ],
    declarations: [PublisherOnboardingEmailReportComponent],
    exports: [PublisherOnboardingEmailReportComponent]
})

export class PublisherOnboardingEmailReportModule { }