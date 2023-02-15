import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { LatestReportComponent } from './latest-report.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        BrowserAnimationsModule
    ],
    declarations: [LatestReportComponent],
    exports: [LatestReportComponent]
})

export class LatestReportModule { }
