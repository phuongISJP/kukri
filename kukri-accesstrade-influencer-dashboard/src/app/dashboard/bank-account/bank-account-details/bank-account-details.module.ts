import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';

import { BankAccountDetailsComponent } from './bank-account-details.component';

@NgModule( {
    imports: [
        BaseModule
    ],
    declarations: [BankAccountDetailsComponent],
    exports: [BankAccountDetailsComponent]
})

export class BankAccountDetailsModule { }