import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { LatestReportComponent } from './latest-report.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
    ],
    declarations: [LatestReportComponent],
    exports: [LatestReportComponent]
})

export class LatestReportModule { }
