import { NgModule } from '@angular/core';
import { CommonModule, DatePipe, PercentPipe } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ReportsComponent } from './reports.component';
import { DailyDeviceReportModule } from './device-report/daily-device-report.module';
import { MonthlyDeviceReportModule } from './device-report/monthly-device-report.module';
import { CampaignReportModule } from './campaign-report/campaign-report.module';
import { NewCampaignReportModule } from './new-campaign-report/campaign-report.module';
import { CreativeReportModule } from './creative-report/creative-report.module';
import { NewCreativeReportModule } from './new-creative-report/creative-report.module';
import { DailyCreativeReportModule } from './creative-report/daily-creative-report.module';
import { NewDailyCreativeReportModule } from './new-creative-report/daily-creative-report.module';
import { DailyReportModule } from './daily-report/daily-report.module';
import { NewDailyReportModule } from './new-daily-report/daily-report.module';
import { MonthlyReportModule } from './monthly-report/monthly-report.module';
import { NewMonthlyReportModule } from './new-monthly-report/monthly-report.module';
import { CustomReportModule } from './custom-report/custom-report.module';
import { NewCustomReportModule } from './new-custom-report/custom-report.module';
import { ConversionReportModule } from './conversion-report/conversion-report.module';
import { NewConversionReportModule } from './new-conversion-report/conversion-report.module';

import { ReportService, GoogleChartsService, SiteService, CreativeService, CheckboxService } from '../../../shared/services';
import { CheckboxNamesPipe, CheckboxFilterPipe } from '../../../shared/pipes';
import { LocalizationService } from '../../../shared/services/common/localization.service';
import { NewDailyDeviceReportModule } from './device-report/new-daily-device-report/daily-device-report.module';
import { NewMonthlyDeviceReportModule } from './device-report/new-monthly-device-report/monthly-device-report.module';


@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        DailyDeviceReportModule,
        MonthlyDeviceReportModule,
        CampaignReportModule,
        CreativeReportModule,
        DailyCreativeReportModule,
        DailyReportModule,
        MonthlyReportModule,
        CustomReportModule,
        ConversionReportModule,
        NewCustomReportModule,
        NewMonthlyReportModule,
        NewDailyReportModule,
        NewDailyDeviceReportModule,
        NewConversionReportModule,
        NewCampaignReportModule,
        NewMonthlyDeviceReportModule,
        NewCreativeReportModule,
        NewDailyCreativeReportModule
    ],
    providers: [ReportService, GoogleChartsService, SiteService, CreativeService, CheckboxService, CheckboxNamesPipe, CheckboxFilterPipe, DatePipe, PercentPipe, LocalizationService],
    declarations: [ReportsComponent],
    exports: [ReportsComponent]
})

export class ReportsModule { }