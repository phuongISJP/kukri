import { NgModule } from '@angular/core';
import { BaseModule } from '../../shared/modules';
import { ReferralComponent } from './referral.component';
import { InvitationUrlModule } from './invitation-url/invitation-url.module';
import { RefereeReportModule } from './referee-report/referee-report.module';

@NgModule( {
    imports: [
        BaseModule,
        InvitationUrlModule,
        RefereeReportModule
    ],
    declarations: [ReferralComponent],
    exports: [ReferralComponent]
} )

export class ReferralModule { }