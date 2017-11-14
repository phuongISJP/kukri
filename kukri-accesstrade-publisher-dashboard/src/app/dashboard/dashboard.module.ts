import { NgModule } from '@angular/core';

import { DashboardComponent } from './dashboard.component';
import { SitesModule } from './sites/sites.module';
import { AccountSettingsModule } from './account-settings/account-settings.module';
import { TopModule } from './top/top.module';
import { PaymentsModule } from './payments/payments.module';
import { FaqsModule } from './faqs/faqs.module';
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
        PaymentsModule,
        FaqsModule
    ],
    providers: [ GuardService, ApiService, MomentService, JwtService, AuthService, NumberService, DateRangePickerService, FileService, CategoryService ],
    declarations: [DashboardComponent],
    exports: [DashboardComponent]
})

export class DashboardModule { }