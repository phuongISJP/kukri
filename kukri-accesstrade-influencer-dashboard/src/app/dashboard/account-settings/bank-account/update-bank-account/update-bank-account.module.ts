import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule } from '../../../../shared/modules';

import { UpdateBankAccountComponent } from './update-bank-account.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule
    ],
    declarations: [UpdateBankAccountComponent],
    exports: [UpdateBankAccountComponent]
})

export class UpdateBankAccountModule { }