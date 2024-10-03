import { NgModule } from '@angular/core';
import { NewReportsComponent } from './new-reports.component';
import { BaseModule } from '../../shared/modules';
import { FormsModule } from '@angular/forms';
import { NewLatestReportModule } from './new-latest-report/new-latest-report.module';
import { NewPaymentReportModule } from './new-payment-report/new-payment-report.module';
import { NewRewardDetailModule } from './new-reward-detail/new-reward-detail.module';
import { NewRewardReportModule } from './new-reward-report/new-reward-report.module';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        NewLatestReportModule,
        NewRewardDetailModule,
        NewRewardReportModule,
        NewPaymentReportModule
    ],
    declarations: [NewReportsComponent],
    exports: [NewReportsComponent]
})

export class NewReportsModule { }