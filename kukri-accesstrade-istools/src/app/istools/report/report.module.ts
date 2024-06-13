import { NgModule } from "@angular/core";
import { PercentPipe } from "@angular/common";
import { RouterModule } from "@angular/router";
import { ConversionReportModule } from "./conversion-report/conversion-report.module";
import { CampaignReportModule } from "./campaign-report/campaign-report.module";
import { SiteReportModule } from "./site-report/site-report.module";
import { DailyReportModule } from "./daily-report/daily-report.module";
import { OnboardingEmailReportModule } from "./onboarding-email-report/onboarding-email-report.module";

import {
  ApiService,
  CampaignService,
  CategoryService,
  CheckboxService,
  CountryService,
  DateRangePickerService,
  EmailService,
  FileService,
  GoogleChartsService,
  JwtService,
  LocalizationService,
  MerchantAccountService,
  MomentService,
  PermissionService,
  PublisherAccountService,
  PublisherAgencyService,
  ReportService,
  SiteService,
  StringService
} from "../../shared/services";

import { ReportComponent } from "./report.component";

import { CheckboxFilterPipe, CheckboxNamesPipe, ItemNamesPipe, ItemValuesPipe } from "../../shared/pipes";
import { BonusReportModule } from "./bonus-report/bonus-report.module";
import { BaseModule, SharedFunctions } from "../../shared";
import { NewCampaignReportModule } from "./new-campaign-report/new-campaign-report.module";
import { NewSiteReportModule } from "./new-site-report/new-site-report.module";
import { NewDailyReportModule } from "./new-daily-report/new-daily-report.module";
import { NewConversionReportModule } from "./new-conversion-report/new-conversion-report.module";

@NgModule( {
  providers: [DateRangePickerService, MomentService, LocalizationService, FileService, CheckboxService, MerchantAccountService, PublisherAccountService, CampaignService, SiteService, ReportService, ApiService, StringService, JwtService, CheckboxFilterPipe, CheckboxNamesPipe, ItemValuesPipe, ItemNamesPipe, GoogleChartsService, PercentPipe, CategoryService, PermissionService, PublisherAgencyService, CountryService, EmailService, SharedFunctions],
  imports: [
    RouterModule,
    ConversionReportModule,
    NewConversionReportModule,
    CampaignReportModule,
    NewCampaignReportModule,
    DailyReportModule,
    NewDailyReportModule,
    SiteReportModule,
    NewSiteReportModule,
    OnboardingEmailReportModule,
    BonusReportModule,
    BaseModule
  ],
  declarations: [ReportComponent],
  exports: [ReportComponent]
} )

export class ReportModule {
}