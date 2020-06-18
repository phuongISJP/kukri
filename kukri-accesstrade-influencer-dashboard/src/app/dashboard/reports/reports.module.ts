import { NgModule } from '@angular/core';
import { ReportsComponent } from './reports.component';
import { BaseModule } from '../../shared/modules';
import { FormsModule } from '@angular/forms';
import { LatestReportModule } from './latest-report/latest-report.module';
import { RewardReportModule } from './reward-report/reward-report.module';
import { PaymentReportModule } from './payment-report/payment-report.module';
import {
    ReportService,
    CountryService
} from '../../shared/services';
import { RewardDetailModule } from './reward-detail/reward-detail.module';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        LatestReportModule,
        RewardReportModule,
        RewardDetailModule,
        PaymentReportModule
    ],
    declarations: [ReportsComponent],
    exports: [ReportsComponent]
})

export class ReportsModule { }