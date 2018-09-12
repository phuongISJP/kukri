import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ConversionReportModule } from './conversion-report/conversion-report.module';

import { ReportComponent } from './report.component';

@NgModule({
    imports: [
        RouterModule,
        ConversionReportModule
    ],
    providers: [],
    declarations: [ReportComponent],
    exports: [ReportComponent]
})

export class ReportModule { }