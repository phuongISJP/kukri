import { NgModule } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ConversionReportModule } from './conversion-report/conversion-report.module';
import { CampaignReportModule } from './campaign-report/campaign-report.module';
import { SiteReportModule } from "./site-report/site-report.module";
import { DailyReportModule } from './daily-report/daily-report.module';
import { PublisherOnboardingEmailReportModule } from './publisher-onboarding-email-report/publisher-onboarding-email-report.module';

import {
    ApiService,
    CampaignService,
    CategoryService,
    CheckboxService,
    CountryService,
    DateRangePickerService,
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
    StringService,
    EmailService
} from '../../shared/services';

import { ReportComponent } from './report.component';

import {
    CheckboxFilterPipe,
    CheckboxNamesPipe,
    ItemValuesPipe,
    ItemNamesPipe
} from '../../shared/pipes';

@NgModule({
    providers: [ DateRangePickerService, MomentService, LocalizationService, FileService, CheckboxService, MerchantAccountService, PublisherAccountService, CampaignService, SiteService, ReportService, ApiService, StringService, JwtService, CheckboxFilterPipe, CheckboxNamesPipe, ItemValuesPipe, ItemNamesPipe, GoogleChartsService, PercentPipe, CategoryService, PermissionService, PublisherAgencyService, CountryService, EmailService],
    imports: [
        RouterModule,
        ConversionReportModule,
        CampaignReportModule,
        DailyReportModule,
        SiteReportModule,
        PublisherOnboardingEmailReportModule
    ],
    declarations: [ReportComponent],
    exports: [ReportComponent]
})

export class ReportModule { }