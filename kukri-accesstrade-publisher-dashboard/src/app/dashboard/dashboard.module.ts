import { NgModule } from '@angular/core';

import { DashboardComponent } from './dashboard.component';
import { SitesModule } from './sites/sites.module';
import { AccountSettingsModule } from './account-settings/account-settings.module';
import { TopModule } from './top/top.module';
import { NewTopModule } from './new-top/top.module';
import { PaymentsModule } from './payments/payments.module';
import { SupportModule } from './support/support.module';
import { FaqModule } from './faq/faq.module';
import { AboutUsModule } from './about-us/about-us.module';
import {
    GuardService,
    ApiService,
    MomentService,
    JwtService,
    AuthService,
    NumberService,
    DateRangePickerService,
    FileService,
    CategoryService
} from '../shared/services';
import { BaseModule } from '../shared/modules';

@NgModule({
    imports: [
        BaseModule,
        SitesModule,
        AccountSettingsModule,
        TopModule,
        NewTopModule,
        PaymentsModule,
        SupportModule,
        FaqModule,
        AboutUsModule
    ],
    providers: [ GuardService, ApiService, MomentService, JwtService, AuthService, NumberService, DateRangePickerService, FileService, CategoryService ],
    declarations: [DashboardComponent],
    exports: [DashboardComponent]
})

export class DashboardModule { }