import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { PaymentReportComponent } from './payment-report.component';
import { ReportService } from '../../../shared/services/reports';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
    ],
    declarations: [PaymentReportComponent],
    exports: [PaymentReportComponent],
    providers: [ReportService]
})

export class PaymentReportModule { }