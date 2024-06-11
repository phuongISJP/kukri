import {NgModule} from '@angular/core';

import {AccountSettingsComponent} from './account-settings.component';
import {SitesModule} from './sites/sites.module';
import {BankAccountModule} from './bank-account/bank-account.module';
import {PublisherAccountModule} from './publisher-account/publisher-account.module';
import { BaseModule, MinimumPaymentModule, PipesModule } from '../../shared/modules';
import {BasePropertyModule} from './sites/base-property/base-property.module';
import {DirectivesModule} from '../../shared/modules/directives.module';

@NgModule( {
    imports: [
        BaseModule,
        SitesModule,
        BankAccountModule,
        PublisherAccountModule,
        BasePropertyModule,
        PipesModule,
        DirectivesModule,
        MinimumPaymentModule
    ],
    declarations: [AccountSettingsComponent],
    exports: [AccountSettingsComponent]
})

export class AccountSettingsModule { }
