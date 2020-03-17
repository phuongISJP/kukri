import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { PaymentReportComponent } from './payment-report.component';
import { PaymentsService } from '../../../shared/services/payments';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
    ],
    declarations: [PaymentReportComponent],
    exports: [PaymentReportComponent],
    providers: [PaymentsService]
})

export class PaymentReportModule { }