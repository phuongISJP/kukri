import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { NewPaymentReportComponent } from './new-payment-report.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        BrowserAnimationsModule
    ],
    declarations: [NewPaymentReportComponent],
    exports: [NewPaymentReportComponent],
})

export class NewPaymentReportModule { }