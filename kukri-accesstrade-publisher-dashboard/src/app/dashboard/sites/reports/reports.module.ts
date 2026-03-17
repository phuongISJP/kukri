import { CommonModule, DatePipe, PercentPipe } from "@angular/common";
import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";

import { CampaignReportModule } from "./campaign-report/campaign-report.module";
import { ConversionReportModule } from "./conversion-report/conversion-report.module";
import { CreativeReportModule } from "./creative-report/creative-report.module";
import { DailyCreativeReportModule } from "./creative-report/daily-creative-report.module";
import { CustomReportModule } from "./custom-report/custom-report.module";
import { DailyReportModule } from "./daily-report/daily-report.module";
import { MonthlyReportModule } from "./monthly-report/monthly-report.module";
import { ReportsComponent } from "./reports.component";

import { BaseModule } from "src/app/shared/modules";
import {
  CheckboxFilterPipe,
  CheckboxNamesPipe,
  CheckboxService,
  CreativeService,
  GoogleChartsService,
  LocalizationService,
  ReportService,
  SiteService,
} from "../../../shared";
import { DailyDeviceReportModule } from "./device-report/daily-device-report/daily-device-report.module";
import { MonthlyDeviceReportModule } from "./device-report/monthly-device-report/monthly-device-report.module";
import { SubIdReportModule } from "./sub-id-report/sub-id-report.module";

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    CustomReportModule,
    MonthlyReportModule,
    DailyReportModule,
    DailyDeviceReportModule,
    ConversionReportModule,
    CampaignReportModule,
    MonthlyDeviceReportModule,
    CreativeReportModule,
    DailyCreativeReportModule,
    SubIdReportModule,
    BaseModule,
  ],
  providers: [
    ReportService,
    GoogleChartsService,
    SiteService,
    CreativeService,
    CheckboxService,
    CheckboxNamesPipe,
    CheckboxFilterPipe,
    DatePipe,
    PercentPipe,
    LocalizationService,
  ],
  declarations: [ReportsComponent],
  exports: [ReportsComponent],
})
export class ReportsModule {}
