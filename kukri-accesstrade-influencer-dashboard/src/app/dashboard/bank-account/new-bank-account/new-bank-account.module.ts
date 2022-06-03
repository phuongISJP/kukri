import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AlertModule, BaseModule } from 'src/app/shared/modules';
import { PageTitleModule } from 'src/app/shared/modules/page-title.module';

import { NewBankAccountComponent } from './new-bank-account.component';

@NgModule( {
    imports: [
        PageTitleModule,
        AlertModule,
        BaseModule,
        FormsModule
    ],
    declarations: [NewBankAccountComponent],
    exports: [NewBankAccountComponent]
})

export class NewBankAccountModule { }