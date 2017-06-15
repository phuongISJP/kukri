import { NgModule } from '@angular/core';
import { BaseModule } from '../../../../shared/modules';

import { ShowBankAccountComponent } from './show-bank-account.component';

@NgModule( {
    imports: [
        BaseModule,
    ],
    declarations: [ShowBankAccountComponent],
    exports: [ShowBankAccountComponent]
})

export class ShowBankAccountModule { }