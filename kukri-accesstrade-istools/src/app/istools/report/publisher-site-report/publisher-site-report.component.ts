import { Component } from "@angular/core";
import {
    CampaignService,
    CheckboxService,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    MerchantAccountService,
    MomentService,
    PublisherAccountService,
    ReportService,
    SiteService
} from "../../../shared/services";
import {
    conversionStatusNames,
    monthlyReportMaxDays,
    periodBase
} from "../../../shared/constants/reports/report-conditions";
import { DateBasedReportComponent } from "../date-based-report.component";
import {
    Checkbox,
    GoogleTableOptions,
    PublisherSiteReportConditions,
    PublisherSiteReportItem
} from "../../../shared/models/";
import { CheckboxFilterPipe } from "../../../shared/pipes/common/checkbox-filter.pipe";

@Component( {
    templateUrl: 'publisher-site-report.component.html'
} )

export class PublisherSiteReportComponent extends DateBasedReportComponent {
    conditions: PublisherSiteReportConditions;
    periodBase = periodBase;
    conversionStatusNames = conversionStatusNames;

    // Google charts table
    reportItems: PublisherSiteReportItem[];
    summary: PublisherSiteReportItem;
    tableOptions: GoogleTableOptions;


    conversionStatuses: Checkbox[] = [];

    constructor( protected dateRangePickerService: DateRangePickerService,
                 protected momentService: MomentService,
                 protected localizationService: LocalizationService,
                 protected fileService: FileService,
                 protected checkboxFilterPipe: CheckboxFilterPipe,
                 protected checkboxService: CheckboxService,
                 protected merchantAccountService: MerchantAccountService,
                 protected publisherAccountService: PublisherAccountService,
                 protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected reportService: ReportService,
                 protected googleChartsService: GoogleChartsService ) {

        super( dateRangePickerService, momentService, localizationService, fileService,
            merchantAccountService, publisherAccountService, campaignService,
            siteService, reportService, googleChartsService );
    }

    ngOnInit(): void {
        this.initConditions();
        this.initDateRangePicker( this.getConditions().fromDate, this.getConditions().toDate, monthlyReportMaxDays );

        this.conversionStatuses = this.checkboxService.initCheckboxes( this.conversionStatus );
    }

    showReport() {
        this.isLoading = true;
        this.isFailed = false;

        let selectedStatuses: Checkbox[] = this.checkboxFilterPipe.transform( this.conversionStatuses );


    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new PublisherSiteReportConditions( fromDate, toDate );
    }

    getConditions(): PublisherSiteReportConditions {
        return this.conditions;
    }

    initDateRangePicker( fromDate: string, toDate: string, dailyReportMaxDays: number ): void {
        this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate, dailyReportMaxDays );
    }
}