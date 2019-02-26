import { NgModule } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ConversionReportModule } from './conversion-report/conversion-report.module';
import { CampaignReportModule } from './campaign-report/campaign-report.module';
import { SiteReportModule } from "./site-report/site-report.module";
import { DailyReportModule } from './daily-report/daily-report.module';

import {
    ApiService,
    CampaignService,
    CategoryService,
    CheckboxService,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    JwtService,
    LocalizationService,
    MerchantAccountService,
    MomentService,
    PublisherAccountService,
    ReportService,
    SiteService,
    StringService,
    PermissionService,
    PublisherAgencyService
} from '../../shared/services';

import { ReportComponent } from './report.component';

import {
    CheckboxFilterPipe,
    CheckboxNamesPipe,
    ItemValuesPipe
} from '../../shared/pipes';

@NgModule({
    providers: [ DateRangePickerService, MomentService, LocalizationService, FileService, CheckboxService, MerchantAccountService, PublisherAccountService, CampaignService, SiteService, ReportService, ApiService, StringService, JwtService, CheckboxFilterPipe, CheckboxNamesPipe, ItemValuesPipe, GoogleChartsService, PercentPipe, CategoryService, PermissionService, PublisherAgencyService ],
    imports: [
        RouterModule,
        ConversionReportModule,
        CampaignReportModule,
        DailyReportModule,
        SiteReportModule
    ],
    declarations: [ReportComponent],
    exports: [ReportComponent]
})

export class ReportModule { }