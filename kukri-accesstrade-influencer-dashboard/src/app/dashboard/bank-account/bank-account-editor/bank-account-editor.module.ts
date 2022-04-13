import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';
import { BankAccountFormModule } from '../bank-account-form/bank-account-form.module';

import { BankAccountEditorComponent } from './bank-account-editor.component';

@NgModule({
    imports: [
        BaseModule,
        BankAccountFormModule
    ],
    declarations: [BankAccountEditorComponent],
    exports: [BankAccountEditorComponent]
})

export class BankAccountEditorModule { }