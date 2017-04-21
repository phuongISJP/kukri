import { NgModule } from '@angular/core';
import { CommonModule, DatePipe, PercentPipe } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ReportsComponent } from './reports.component';
import { DailyDeviceReportModule } from './device-report/daily-device-report.module';
import { MonthlyDeviceReportModule } from './device-report/monthly-device-report.module';
import { CreativeReportModule } from './creative-report/creative-report.module';
import { CreativeDailyReportModule } from './creative-report/creative-daily-report.module';
import { DailyReportModule } from './daily-report/daily-report.module';
import { MonthlyReportModule } from './monthly-report/monthly-report.module';
import { CustomReportModule } from './custom-report/custom-report.module';
import { ConversionReportModule } from './conversion-report/conversion-report.module';
import { LoaderModule } from '../../../shared/modules';

import { ReportService, GoogleChartsService, DateRangePickerService, SiteService, CreativeService, CheckboxService } from '../../../shared/services';
import { CheckboxNamesPipe, CheckboxFilterPipe } from '../../../shared/pipes';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        DailyDeviceReportModule,
        MonthlyDeviceReportModule,
        CreativeReportModule,
        CreativeDailyReportModule,
        DailyReportModule,
        MonthlyReportModule,
        CustomReportModule,
        ConversionReportModule
    ],
    providers: [ReportService, GoogleChartsService, DateRangePickerService, SiteService, CreativeService, CheckboxService, CheckboxNamesPipe, CheckboxFilterPipe, DatePipe, PercentPipe],
    declarations: [ReportsComponent],
    exports: [ReportsComponent]
})

export class ReportsModule { }