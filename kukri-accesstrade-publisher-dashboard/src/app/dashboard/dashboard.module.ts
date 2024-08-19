import { NgModule } from '@angular/core';

import { DashboardComponent } from './dashboard.component';
import { SitesModule } from './sites/sites.module';
import { AccountSettingsModule } from './account-settings/account-settings.module';
import { TopModule } from './top/top.module';
import { PaymentsModule } from './payments/payments.module';
import { SupportModule } from './support/support.module';
import { FaqModule } from './faq/faq.module';
import { AboutUsModule } from './about-us/about-us.module';
import {
    ApiService,
    AuthService,
    BankAccountService,
    CategoryService,
    DateRangePickerService,
    FileService,
    GuardService,
    JwtService,
    MomentService,
    NumberService,
    PagesService
} from '../shared';
import { BaseModule, HeaderAccountMenuModule, LanguageSwitchModule } from '../shared/modules';
import { WelcomeMessagesModule } from './welcome-messages/welcome-messages.module';
import { QuickQuestionsModule } from './quick-questions/quick-questions.module';
import { ReferralModule } from './referral/referral.module';
import {
    NotificationListingModule
} from './notification-listing/notification-listing.module';

@NgModule({
    imports: [
        BaseModule,
        SitesModule,
        AccountSettingsModule,
        TopModule,
        PaymentsModule,
        SupportModule,
        FaqModule,
        AboutUsModule,
        LanguageSwitchModule,
        WelcomeMessagesModule,
        QuickQuestionsModule,
        ReferralModule,
        NotificationListingModule,
        HeaderAccountMenuModule
    ],
    providers: [ GuardService, ApiService, MomentService, JwtService, AuthService, NumberService, DateRangePickerService, FileService, CategoryService, BankAccountService, PagesService],
    declarations: [DashboardComponent],
    exports: [DashboardComponent]
})

export class DashboardModule { }
