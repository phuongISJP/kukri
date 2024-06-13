import {NgModule} from '@angular/core';

import {BaseModule} from '../../shared/modules';
import {BankAccountComponent} from './bank-account.component';
import {BankAccountEditorModule} from './bank-account-editor/bank-account-editor.module';
import {NewBankAccountModule} from './new-bank-account/new-bank-account.module';
import {BankAccountDetailsModule} from './bank-account-details/bank-account-details.module';
import {MaintenanceModule} from './maintenance/maintenance.module';
import {OtpVerificationModule} from './otp-verification/otp-verification.module';


@NgModule( {
    imports: [
        BaseModule,
        NewBankAccountModule,
        BankAccountEditorModule,
        BankAccountDetailsModule,
        MaintenanceModule,
        OtpVerificationModule
    ],
    declarations: [BankAccountComponent],
    exports: [BankAccountComponent]
})

export class BankAccountModule { }