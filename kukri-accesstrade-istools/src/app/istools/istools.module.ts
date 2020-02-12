import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TopModule } from './top/top.module';
import { ReportModule } from './report/report.module';
import { PublisherOnboardingEmailModule } from './publisher-onboarding-email/publisher-onboarding-email.module';
import { ConversionModule } from './conversion/conversion.module';

import { IstoolsComponent } from './istools.component';
import { IntegrationModule } from "./integration/integration.module";

@NgModule({
    imports: [
        TopModule,
        ReportModule,
        RouterModule,
        PublisherOnboardingEmailModule,
        IntegrationModule,
        ConversionModule
    ],
    providers: [],
    declarations: [IstoolsComponent],
    exports: [IstoolsComponent]
})

export class IstoolsModule { }