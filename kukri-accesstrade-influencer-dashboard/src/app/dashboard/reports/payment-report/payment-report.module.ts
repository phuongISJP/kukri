import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { PaymentReportComponent } from './payment-report.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
    ],
    declarations: [PaymentReportComponent],
    exports: [PaymentReportComponent],
})

export class PaymentReportModule { }