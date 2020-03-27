import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { LatestReportComponent } from './latest-report.component';
import { PaymentsService } from '../../../shared/services/payments';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
    ],
    declarations: [LatestReportComponent],
    exports: [LatestReportComponent],
    providers: [PaymentsService]
})

export class LatestReportModule { }
