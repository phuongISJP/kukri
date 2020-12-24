import { NgModule } from '@angular/core';

import { BaseModule } from '../../../shared/modules';
import { BankAccountComponent } from './bank-account.component';
import { ShowBankAccountModule } from './show-bank-account/show-bank-account.module';
import { UpdateBankAccountModule } from './update-bank-account/update-bank-account.module';

import { BankAccountService, CurrencyService } from '../../../shared/services';

@NgModule( {
    imports: [
        BaseModule,
        ShowBankAccountModule,
        UpdateBankAccountModule
    ],
    providers: [BankAccountService, CurrencyService],
    declarations: [BankAccountComponent],
    exports: [BankAccountComponent]
})

export class BankAccountModule { }