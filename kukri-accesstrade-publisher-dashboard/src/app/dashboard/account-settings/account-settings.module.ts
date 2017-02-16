import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { AccountSettingsComponent } from './account-settings.component';
import { SitesModule} from './sites/sites.module';
import { BankAccountModule} from './bank-account/bank-account.module';
import { PublisherAccountModule} from './publisher-account/publisher-account.module';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        SitesModule,
        BankAccountModule,
        PublisherAccountModule
    ],
    declarations: [AccountSettingsComponent],
    exports: [AccountSettingsComponent]
})

export class AccountSettingsModule { }