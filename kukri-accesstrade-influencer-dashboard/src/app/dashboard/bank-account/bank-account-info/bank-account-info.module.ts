import { NgModule } from '@angular/core';
import { PageTitleModule } from 'src/app/shared/modules/page-title.module';
import { BankAccountFormModule } from '../bank-account-form/bank-account-form.module';

import { BankAccountInfoComponent } from '../bank-account-info/bank-account-info.component';

@NgModule( {
    imports: [
        PageTitleModule,
        BankAccountFormModule
    ],
    declarations: [BankAccountInfoComponent],
    exports: [BankAccountInfoComponent]
})

export class BankAccountInfoModule { }