import { NgModule } from '@angular/core';

import { BaseModule } from '../../shared/modules';
import { BankAccountComponent } from './bank-account.component';
import { BankAccountEditorModule } from './bank-account-editor/bank-account-editor.module';


@NgModule( {
    imports: [
        BaseModule,
        BankAccountEditorModule
    ],
    declarations: [BankAccountComponent],
    exports: [BankAccountComponent]
})

export class BankAccountModule { }