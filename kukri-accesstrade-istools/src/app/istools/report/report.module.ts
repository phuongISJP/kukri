import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ConversionReportModule } from './conversion-report/conversion-report.module';
import {
    DateRangePickerService,
    MomentService,
    LocalizationService,
    FileService,
    CheckboxService,
    MerchantAccountService,
    PublisherAccountService,
    MerchantCampaignService,
    PublisherSiteService,
    ReportService,
    ApiService,
    StringService,
    JwtService
} from '../../shared/services';

import { ReportComponent } from './report.component';

import { CheckboxFilterPipe, CheckboxNamesPipe, ItemValuesPipe } from '../../shared/pipes';

@NgModule({
    imports: [
        RouterModule,
        ConversionReportModule
    ],
    providers: [ DateRangePickerService, MomentService, LocalizationService, FileService, CheckboxService, MerchantAccountService, PublisherAccountService, MerchantCampaignService, PublisherSiteService, ReportService, ApiService, StringService, JwtService, CheckboxFilterPipe, CheckboxNamesPipe, ItemValuesPipe ],
    declarations: [ReportComponent],
    exports: [ReportComponent]
})

export class ReportModule { }