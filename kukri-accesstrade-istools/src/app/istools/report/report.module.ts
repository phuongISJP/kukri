import { NgModule } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ConversionReportModule } from './conversion-report/conversion-report.module';
import { CampaignReportModule } from './campaign-report/campaign-report.module';
import { SiteReportModule } from './site-report/site-report.module';
import { DailyReportModule } from './daily-report/daily-report.module';
import {
    OnboardingEmailReportModule
} from './onboarding-email-report/onboarding-email-report.module';

import {
    ApiService,
    BaseModule,
    BranchCodeService,
    CampaignService,
    CategoryService,
    CheckboxFilterPipe,
    CheckboxNamesPipe,
    CheckboxService,
    CountryService,
    DateRangePickerService,
    EmailService,
    FieldMappingService,
    FileService,
    GoogleChartsService,
    ItemNamesPipe,
    ItemValuesPipe,
    JwtService,
    LocalizationService,
    MerchantAccountService,
    MomentService,
    PermissionService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SharedFunctions,
    SiteService,
    StringService
} from '../../shared';

import { ReportComponent } from './report.component';
import { BonusReportModule } from './bonus-report/bonus-report.module';

@NgModule( {
    providers: [DateRangePickerService, MomentService, LocalizationService,
        FileService, CheckboxService, MerchantAccountService, PublisherAccountService,
        CampaignService, SiteService, ReportService, ApiService, StringService, JwtService,
        CheckboxFilterPipe, CheckboxNamesPipe, ItemValuesPipe, ItemNamesPipe,
        GoogleChartsService, PercentPipe, CategoryService, PermissionService,
        PublisherAgencyService, CountryService, EmailService, FieldMappingService,
        BranchCodeService, SharedFunctions],
    imports: [
        RouterModule,
        ConversionReportModule,
        CampaignReportModule,
        DailyReportModule,
        SiteReportModule,
        OnboardingEmailReportModule,
        BonusReportModule,
        BaseModule
    ],
    declarations: [ReportComponent],
    exports: [ReportComponent]
} )

export class ReportModule {
}
