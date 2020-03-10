import { NgModule } from '@angular/core';

import { BaseModule } from '../../shared/modules';
import { BankAccountComponent } from './bank-account.component';
import { BankAccountInfoModule } from './bank-account-info/bank-account-info.module';
import { UpdateBankAccountModule } from './update-bank-account/update-bank-account.module';


@NgModule( {
    imports: [
        BaseModule,
        BankAccountInfoModule,
        UpdateBankAccountModule
    ],
    declarations: [BankAccountComponent],
    exports: [BankAccountComponent]
})

export class BankAccountModule { }