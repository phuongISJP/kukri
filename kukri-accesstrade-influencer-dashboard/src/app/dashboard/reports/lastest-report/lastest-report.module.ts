import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { LastestReportComponent } from './lastest-report.component';
import { PaymentsService } from '../../../shared/services/payments';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
    ],
    declarations: [LastestReportComponent],
    exports: [LastestReportComponent],
    providers: [PaymentsService]
})

export class LastestReportModule { }
