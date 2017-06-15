import { NgModule } from '@angular/core';
import { CommonModule, DatePipe, PercentPipe } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ReportsComponent } from './reports.component';
import { DailyDeviceReportModule } from './device-report/daily-device-report.module';
import { MonthlyDeviceReportModule } from './device-report/monthly-device-report.module';
import { CreativeReportModule } from './creative-report/creative-report.module';
import { DailyCreativeReportModule } from './creative-report/daily-creative-report.module';
import { DailyReportModule } from './daily-report/daily-report.module';
import { MonthlyReportModule } from './monthly-report/monthly-report.module';
import { CustomReportModule } from './custom-report/custom-report.module';
import { ConversionReportModule } from './conversion-report/conversion-report.module';
import {} from "./../../../shared/services/";

import { ReportService, GoogleChartsService, DateRangePickerService, SiteService, CreativeService, CheckboxService } from '../../../shared/services';
import { CheckboxNamesPipe, CheckboxFilterPipe } from '../../../shared/pipes';
import {LoadTranslateService} from "../../../shared/services/load-translate/translate.service";

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        DailyDeviceReportModule,
        MonthlyDeviceReportModule,
        CreativeReportModule,
        DailyCreativeReportModule,
        DailyReportModule,
        MonthlyReportModule,
        CustomReportModule,
        ConversionReportModule
    ],
    providers: [ReportService, GoogleChartsService, SiteService, CreativeService, CheckboxService, CheckboxNamesPipe, CheckboxFilterPipe, DatePipe, PercentPipe, LoadTranslateService],
    declarations: [ReportsComponent],
    exports: [ReportsComponent]
})

export class ReportsModule { }