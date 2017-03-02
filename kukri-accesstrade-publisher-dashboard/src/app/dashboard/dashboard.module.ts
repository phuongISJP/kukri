import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { DashboardComponent } from './dashboard.component';
import { SitesModule } from './sites/sites.module';
import { AccountSettingsModule } from './account-settings/account-settings.module';
import { TopModule } from './top/top.module';
import { GuardService, ApiService, TimeService, JwtService, AuthService } from '../shared/services';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        SitesModule,
        AccountSettingsModule,
        TopModule
    ],
    providers: [GuardService, ApiService, TimeService, JwtService, AuthService],
    declarations: [DashboardComponent],
    exports: [DashboardComponent]
})

export class DashboardModule { }