import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { PaymentReportComponent } from './payment-report.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        BrowserAnimationsModule
    ],
    declarations: [PaymentReportComponent],
    exports: [PaymentReportComponent],
})

export class PaymentReportModule { }