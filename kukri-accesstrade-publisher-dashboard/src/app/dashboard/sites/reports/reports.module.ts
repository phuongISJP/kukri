import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ReportsComponent } from './reports.component';
import { DeviceReportModule } from './device-report/device-report.module';
import { DeviceDailyReportModule } from './device-report/device-daily-report.module';
import { CreativeReportModule } from './creative-report/creative-report.module';
import { CreativeDailyReportModule } from './creative-report/creative-daily-report.module';
import { DailyReportModule } from './daily-report/daily-report.module';
import { MonthlyReportModule } from './monthly-report/monthly-report.module';
import { CustomReportModule } from './custom-report/custom-report.module';
import { ConversionReportModule } from './conversion-report/conversion-report.module';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        DeviceReportModule,
        DeviceDailyReportModule,
        CreativeReportModule,
        CreativeDailyReportModule,
        DailyReportModule,
        MonthlyReportModule,
        CustomReportModule,
        ConversionReportModule
    ],
    declarations: [ReportsComponent],
    exports: [ReportsComponent]
})

export class ReportsModule { }