import { NgModule } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ConversionReportModule } from './conversion-report/conversion-report.module';
import { CampaignReportModule } from './campaign-report/campaign-report.module';
import { DailyReportModule } from './daily-report/daily-report.module';

import {
    DateRangePickerService,
    MomentService,
    LocalizationService,
    FileService,
    CheckboxService,
    MerchantAccountService,
    PublisherAccountService,
    CampaignService,
    SiteService,
    ReportService,
    ApiService,
    StringService,
    JwtService,
    GoogleChartsService,
    CategoryService
} from '../../shared/services';

import { ReportComponent } from './report.component';

import { CheckboxFilterPipe, CheckboxNamesPipe, ItemValuesPipe } from '../../shared/pipes';

@NgModule({
    imports: [
        RouterModule,
        ConversionReportModule,
        CampaignReportModule,
        DailyReportModule
    ],
    providers: [ DateRangePickerService, MomentService, LocalizationService, FileService, CheckboxService, MerchantAccountService, PublisherAccountService, CampaignService, SiteService, ReportService, ApiService, StringService, JwtService, CheckboxFilterPipe, CheckboxNamesPipe, ItemValuesPipe, GoogleChartsService, PercentPipe, CategoryService ],
    declarations: [ReportComponent],
    exports: [ReportComponent]
})

export class ReportModule { }