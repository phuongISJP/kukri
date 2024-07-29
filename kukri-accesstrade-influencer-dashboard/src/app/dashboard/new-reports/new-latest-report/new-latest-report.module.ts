import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { NewLatestReportComponent } from './new-latest-report.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        BrowserAnimationsModule
    ],
    declarations: [NewLatestReportComponent],
    exports: [NewLatestReportComponent]
})

export class NewLatestReportModule { }
