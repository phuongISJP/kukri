import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageTitleModule } from 'src/app/shared/modules/page-title.module';
import { AlertModule, BaseModule } from '../../../shared/modules';

import { BankAccountEditorComponent } from './bank-account-editor.component';

@NgModule({
    imports: [
        PageTitleModule,
        AlertModule,
        BaseModule,
        FormsModule
    ],
    declarations: [BankAccountEditorComponent],
    exports: [BankAccountEditorComponent]
})

export class BankAccountEditorModule { }