import { NgModule } from '@angular/core';
import { BaseModule, PipesModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { PaymentReportComponent } from './payment-report.component';
import { InfiniteScrollModule } from 'ngx-infinite-scroll'

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        InfiniteScrollModule,
        PipesModule
    ],
    declarations: [PaymentReportComponent],
    exports: [PaymentReportComponent]
})

export class PaymentReportModule { }