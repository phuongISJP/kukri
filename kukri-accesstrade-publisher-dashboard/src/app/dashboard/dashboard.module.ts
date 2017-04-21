import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { DashboardComponent } from './dashboard.component';
import { SitesModule } from './sites/sites.module';
import { AccountSettingsModule } from './account-settings/account-settings.module';
import { TopModule } from './top/top.module';
import { PaymentsModule } from './payments/payments.module';
import { GuardService, ApiService, MomentService, JwtService, AuthService, NumberService } from '../shared/services';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        SitesModule,
        AccountSettingsModule,
        TopModule,
        PaymentsModule
    ],
    providers: [GuardService, ApiService, MomentService, JwtService, AuthService, NumberService],
    declarations: [DashboardComponent],
    exports: [DashboardComponent]
})

export class DashboardModule { }