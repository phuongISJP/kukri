import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { BankAccountComponent } from './bank-account.component';
import { ShowBankAccountModule } from './show-bank-account/show-bank-account.module';

import { BankAccountService } from '../../../shared/services';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        ShowBankAccountModule
    ],
    providers: [BankAccountService],
    declarations: [BankAccountComponent],
    exports: [BankAccountComponent]
})

export class BankAccountModule { }