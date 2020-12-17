import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TopModule } from './top/top.module';
import { ReportModule } from './report/report.module';
import { PublisherOnboardingEmailModule } from './publisher-onboarding-email/publisher-onboarding-email.module';
import { ConversionModule } from './conversion/conversion.module';

import { IstoolsComponent } from './istools.component';
import { IntegrationModule } from "./integration/integration.module";
import { ReferralModule } from "./referral/referral.module";
import { AffiliationMassRestrictionModule } from './affiliation-mass-restriction/affiliation-mass-restriction.module';

@NgModule({
    imports: [
        TopModule,
        ReportModule,
        RouterModule,
        PublisherOnboardingEmailModule,
        IntegrationModule,
        ConversionModule,
        ReferralModule,
        AffiliationMassRestrictionModule
    ],
    providers: [],
    declarations: [IstoolsComponent],
    exports: [IstoolsComponent]
})

export class IstoolsModule { }