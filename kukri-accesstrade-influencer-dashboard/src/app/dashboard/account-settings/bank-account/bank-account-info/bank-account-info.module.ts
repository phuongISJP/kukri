import { NgModule } from '@angular/core';
import { BaseModule } from '../../../../shared/modules';

import { BankAccountInfoComponent } from './bank-account-info.component';

@NgModule( {
    imports: [
        BaseModule,
    ],
    declarations: [BankAccountInfoComponent],
    exports: [BankAccountInfoComponent]
})

export class BankAccountInfoModule { }