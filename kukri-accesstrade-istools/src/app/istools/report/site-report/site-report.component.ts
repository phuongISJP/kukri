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
    SiteService,
    CategoryService
} from "../../../shared/services";
import {
    conversionStatusNames as CONVERSION_STATUS_NAMES,
    exportFileLocalizationNames,
    monthlyReportMaxDays,
    periodBase as PERIOD_BASE,
    reportHeaderByConfirmationDate,
    reportHeaderByConversionDate,
    apiParamValueSeparator
} from "../../../shared/constants";
import { DateBasedReportComponent } from "../date-based-report.component";
import {
    Checkbox,
    GoogleTableOptions,
    PublisherSiteReport,
    PublisherSiteReportConditions,
    PublisherSiteReportItem
} from "../../../shared/models/";
import { CheckboxFilterPipe, SiteStatusIconClassPipe, ItemValuesPipe } from "../../../shared/pipes/";

@Component( {
    templateUrl: 'site-report.component.html'
} )

export class SiteReportComponent extends DateBasedReportComponent {
    conditions: PublisherSiteReportConditions;
    periodBase = PERIOD_BASE;
    conversionStatusNames = CONVERSION_STATUS_NAMES;

    // Google charts table
    reportItems: PublisherSiteReportItem[];
    summary: PublisherSiteReportItem;
    tableOptions: GoogleTableOptions;
    publisherSiteReportTableColumnNames: string[] = [];

    conversionStatuses: Checkbox[] = [];
    currentPageSize: number;

    constructor( protected dateRangePickerService: DateRangePickerService,
                 protected momentService: MomentService,
                 protected localizationService: LocalizationService,
                 protected fileService: FileService,
                 protected checkboxFilterPipe: CheckboxFilterPipe,
                 protected merchantAccountService: MerchantAccountService,
                 protected publisherAccountService: PublisherAccountService,
                 protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected reportService: ReportService,
                 protected googleChartsService: GoogleChartsService,
                 protected categoryService: CategoryService,
                 protected checkboxService: CheckboxService,
                 private itemValuesPipe: ItemValuesPipe) {

        super( dateRangePickerService, momentService, localizationService, fileService,
            merchantAccountService, publisherAccountService, campaignService,
            siteService, reportService, googleChartsService, categoryService, checkboxService );
    }

    ngOnInit(): void {
        this.initConditions();
        this.loadSiteTypes();
        this.loadCategories();
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate, monthlyReportMaxDays );
        this.conversionStatuses = this.checkboxService.initCheckboxes( this.conversionStatus );
    }

    showReport() {
        this.isLoading = true;
        this.isFailed = false;

        let selectedStatuses: Checkbox[] = this.checkboxFilterPipe.transform( this.conversionStatuses );

        this.conditions.selectedSiteTypes =
            this.itemValuesPipe.transform( this.selectedSiteTypes, apiParamValueSeparator );
        this.conditions.selectedSiteCategories =
            this.itemValuesPipe.transform( this.selectedSiteCategories, apiParamValueSeparator );

        if ( this.conditions.selectedPeriodBase == this.periodBase.conversionDate ) {
            this.publisherSiteReportTableColumnNames = reportHeaderByConversionDate;
        } else {
            this.publisherSiteReportTableColumnNames = reportHeaderByConfirmationDate;
        }

        this.reportService.getPublisherSiteReport( this.conditions, selectedStatuses ).subscribe(
            ( report: PublisherSiteReport ) => {
                this.isLoading = false;
                this.reportItems = report.reportItems;
                this.summary = report.totalReport;
                this.concatenatePublisherName();
                this.drawTable();
            },
            error => {
                this.reportItems = [];
                this.summary = null;
                this.isFailed = true;
                this.isLoading = false;
            }
        )

    }

    drawTable(): void {
        this.tableOptions = this.googleChartsService.getTableOptions( this.reportItems, this.publisherSiteReportTableColumnNames );
        this.tableOptions.options[ 'frozenColumns' ] = 2;
        this.currentPageSize = this.tableOptions.options.pageSize;
    }

    exportReportToCSV(): void {
        this.summary.siteName = this.localizationService.localize( 'TOTAL' ) + ':';
        this.exportTableToCSV( this.reportItems.concat( this.summary ), this.publisherSiteReportTableColumnNames,
            this.conditions.fromDate, this.conditions.toDate, exportFileLocalizationNames.publisherSiteReport );
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new PublisherSiteReportConditions( fromDate, toDate );
    }

    initDateRangePicker( fromDate: string, toDate: string, dailyReportMaxDays: number ): void {
        this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate, dailyReportMaxDays );
    }

    setTablePageSize( size: number ): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    concatenatePublisherName(): void {
        this.reportItems.forEach( item => {
            let firstName: string = item.publisherFirstName ? item.publisherFirstName : "";
            let lastName: string = item.publisherLastName ? item.publisherLastName : "";
            item.publisherName = firstName + ' ' + lastName;
        } );
    }
}
