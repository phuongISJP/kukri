import { NgModule } from '@angular/core';
import { BaseModule } from '../../shared/modules';
import { ReferralComponent } from './referral.component';
import { InvitationUrlModule } from './invitation-url/invitation-url.module';

@NgModule( {
    imports: [
        BaseModule,
        InvitationUrlModule
    ],
    providers: [],
    declarations: [ReferralComponent],
    exports: [ReferralComponent]
})

export class ReferralModule { }