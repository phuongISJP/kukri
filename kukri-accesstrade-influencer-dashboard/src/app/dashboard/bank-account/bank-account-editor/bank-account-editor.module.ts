import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule } from '../../../shared/modules';

import { BankAccountEditorComponent } from './bank-account-editor.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule
    ],
    declarations: [BankAccountEditorComponent],
    exports: [BankAccountEditorComponent]
})

export class BankAccountEditorModule { }