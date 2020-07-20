import { NgModule } from '@angular/core';
import { ReportsComponent } from './reports.component';
import { BaseModule } from '../../shared/modules';
import { FormsModule } from '@angular/forms';
import { LatestReportModule } from './latest-report/latest-report.module';
import { PaymentReportModule } from './payment-report/payment-report.module';
import { RewardDetailModule } from './reward-detail/reward-detail.module';
import { RewardReportModule } from './reward-report/reward-report.module';
import {
    ReportService,
    CountryService
} from '../../shared/services';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        LatestReportModule,
        RewardDetailModule,
        RewardReportModule,
        PaymentReportModule
    ],
    declarations: [ReportsComponent],
    exports: [ReportsComponent]
})

export class ReportsModule { }