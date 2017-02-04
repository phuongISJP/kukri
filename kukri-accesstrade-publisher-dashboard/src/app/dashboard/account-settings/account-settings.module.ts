import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { AccountSettingsComponent } from './account-settings.component';
import { WebsitesModule} from './websites/websites.module';
import { BankAccountModule} from './bank-account/bank-account.module';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        WebsitesModule,
        BankAccountModule
    ],
    declarations: [AccountSettingsComponent],
    exports: [AccountSettingsComponent]
})

export class AccountSettingsModule { }