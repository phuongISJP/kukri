import { NgModule } from '@angular/core';
import { AlertModule, BaseModule } from 'src/app/shared/modules';
import { PageTitleModule } from 'src/app/shared/modules/page-title.module';
import { BankAccountFormModule } from '../bank-account-form/bank-account-form.module';

import { NewBankAccountComponent } from './new-bank-account.component';

@NgModule( {
    imports: [
        PageTitleModule,
        BankAccountFormModule,
        AlertModule,
        BaseModule
    ],
    declarations: [NewBankAccountComponent],
    exports: [NewBankAccountComponent]
})

export class NewBankAccountModule { }