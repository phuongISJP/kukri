import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { LastestReportComponent } from './lastest-report.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
    ],
    declarations: [LastestReportComponent],
    exports: [LastestReportComponent]
})

export class LastestReportModule { }
