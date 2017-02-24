import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { DashboardComponent } from './dashboard.component';
import { CampaignsModule } from './campaigns/campaigns.module';
import { ReportsModule } from './reports/reports.module';
import { AccountSettingsModule } from './account-settings/account-settings.module';
import { TopModule } from './top/top.module';
import { GuardService, ApiService, TimeService, JwtService, AuthService } from '../shared/services';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        CampaignsModule,
        ReportsModule,
        AccountSettingsModule,
        TopModule
    ],
    providers: [GuardService, ApiService, TimeService, JwtService, AuthService],
    declarations: [DashboardComponent],
    exports: [DashboardComponent]
})

export class DashboardModule { }