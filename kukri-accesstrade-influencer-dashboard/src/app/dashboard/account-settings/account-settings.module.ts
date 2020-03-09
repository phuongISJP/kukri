import { NgModule } from '@angular/core';

import { AccountSettingsComponent } from './account-settings.component';
import { BankAccountModule} from './bank-account/bank-account.module';
import { BaseModule } from '../../shared/modules';

@NgModule( {
    imports: [
        BaseModule,
        BankAccountModule
    ],
    declarations: [AccountSettingsComponent],
    exports: [AccountSettingsComponent]
})

export class AccountSettingsModule { }