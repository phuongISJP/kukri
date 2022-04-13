import { NgModule } from '@angular/core';

import { BaseModule } from '../../shared/modules';
import { BankAccountComponent } from './bank-account.component';
import { BankAccountEditorModule } from './bank-account-editor/bank-account-editor.module';
import { BankAccountInfoModule } from './bank-account-info/bank-account-info.module';
import { BankAccountDetailsModule } from './bank-account-details/bank-account-details.module';


@NgModule( {
    imports: [
        BaseModule,
        BankAccountInfoModule,
        BankAccountEditorModule,
        BankAccountDetailsModule
    ],
    declarations: [BankAccountComponent],
    exports: [BankAccountComponent]
})

export class BankAccountModule { }