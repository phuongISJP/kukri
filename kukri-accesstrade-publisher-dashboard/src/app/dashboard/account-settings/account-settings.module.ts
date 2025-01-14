import { NgModule } from '@angular/core';
import { AccountSettingsComponent } from './account-settings.component';
import { BasePropertyModule, SitesModule } from './sites';
import { BankAccountModule } from './bank-account';
import { PublisherAccountModule } from './publisher-account';
import { BaseModule, MinimumPaymentModule, PipesModule } from '../../shared/modules';
import { DirectivesModule } from '../../shared/modules/directives.module';
import { AtNoticeModule } from '../../shared/modules/at-notice.module';

@NgModule( {
    imports: [
        BaseModule,
        SitesModule,
        BankAccountModule,
        PublisherAccountModule,
        BasePropertyModule,
        PipesModule,
        DirectivesModule,
        MinimumPaymentModule,
        AtNoticeModule,
    ],
    declarations: [AccountSettingsComponent],
    exports: [AccountSettingsComponent]
})

export class AccountSettingsModule { }
