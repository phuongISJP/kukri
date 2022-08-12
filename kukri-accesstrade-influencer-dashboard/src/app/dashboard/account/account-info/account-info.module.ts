import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';

import { AccountInfoComponent } from './account-info.component';
import { ReferralService } from "../../../shared/services/referral/referral.service";

@NgModule( {
    imports: [
        BaseModule,
    ],
    providers: [ReferralService],
    declarations: [AccountInfoComponent],
    exports: [AccountInfoComponent]
} )

export class AccountInfoModule { }