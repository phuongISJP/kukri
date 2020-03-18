import { NgModule } from '@angular/core';

import { BaseModule } from '../../shared/modules';
import { BankAccountComponent } from './bank-account.component';
import { BankAccountInfoModule } from './bank-account-info/bank-account-info.module';
import { BankAccountEditorModule } from './bank-account-editor/bank-account-editor.module';


@NgModule( {
    imports: [
        BaseModule,
        BankAccountInfoModule,
        BankAccountEditorModule
    ],
    declarations: [BankAccountComponent],
    exports: [BankAccountComponent]
})

export class BankAccountModule { }