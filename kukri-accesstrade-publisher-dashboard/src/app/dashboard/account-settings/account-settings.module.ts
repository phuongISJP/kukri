import { NgModule } from '@angular/core';

import { AccountSettingsComponent } from './account-settings.component';
import { SitesModule} from './sites/sites.module';
import { BankAccountModule} from './bank-account/bank-account.module';
import { PublisherAccountModule} from './publisher-account/publisher-account.module';
import { AffiliationLinkUrlsModule, BaseModule} from '../../shared/modules';
import {BasePropertyModule} from './sites/base-property/base-property.module';

@NgModule( {
    imports: [
        BaseModule,
        SitesModule,
        BankAccountModule,
        PublisherAccountModule,
        BasePropertyModule,
        AffiliationLinkUrlsModule
    ],
    declarations: [AccountSettingsComponent],
    exports: [AccountSettingsComponent]
})

export class AccountSettingsModule { }