import { NgModule } from '@angular/core';
import { ReportsComponent } from './reports.component';
import { BaseModule } from '../../shared/modules';
import { FormsModule } from '@angular/forms';
import { LastestReportModule } from './lastest-report/lastest-report.module';
import { RewardReportModule } from './reward-report/reward-report.module';
import { PaymentReportModule } from './payment-report/payment-report.module';
import {
    ReportService,
    CountryService,
    SiteService
} from '../../shared/services';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        LastestReportModule,
        RewardReportModule,
        PaymentReportModule
    ],
    providers: [ReportService, CountryService, SiteService],
    declarations: [ReportsComponent],
    exports: [ReportsComponent]
})

export class ReportsModule { }