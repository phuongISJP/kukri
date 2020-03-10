import { NgModule } from '@angular/core';

import { BaseModule } from '../../../shared/modules';
import { BankAccountComponent } from './bank-account.component';
import { BankAccountInfoModule } from './bank-account-info/bank-account-info.module';
import { UpdateBankAccountModule } from './update-bank-account/update-bank-account.module';

import { BankAccountService } from '../../../shared/services';

@NgModule( {
    imports: [
        BaseModule,
        BankAccountInfoModule,
        UpdateBankAccountModule
    ],
    providers: [BankAccountService],
    declarations: [BankAccountComponent],
    exports: [BankAccountComponent]
})

export class BankAccountModule { }