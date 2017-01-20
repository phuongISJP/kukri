import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DailyReportComponent } from './daily-report.component';
//import { Ng2GoogleChartsModule } from 'ng2-google-charts';

@NgModule({
    imports: [
        CommonModule,
        RouterModule
//        ,Ng2GoogleChartsModule
        ],
    declarations: [DailyReportComponent],
    exports: [DailyReportComponent]
})

export class DailyReportModule {
}
