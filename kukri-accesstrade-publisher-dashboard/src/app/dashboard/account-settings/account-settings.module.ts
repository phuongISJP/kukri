import { NgModule } from '@angular/core';

import { AccountSettingsComponent } from './account-settings.component';
import { SitesModule} from './sites/sites.module';
import { BankAccountModule} from './bank-account/bank-account.module';
import { PublisherAccountModule} from './publisher-account/publisher-account.module';
import { BaseModule } from '../../shared/modules';

@NgModule( {
    imports: [
        BaseModule,
        SitesModule,
        BankAccountModule,
        PublisherAccountModule
    ],
    declarations: [AccountSettingsComponent],
    exports: [AccountSettingsComponent]
})

export class AccountSettingsModule { }