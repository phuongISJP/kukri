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
    conversionStatusNames,
    exportFileLocalizationNames,
    monthlyReportMaxDays,
    periodBase,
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
import { CheckboxFilterPipe, SiteStatusIconClassPipe, ItemValuesPipe} from "../../../shared/pipes/";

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
        this.initDateRangePicker( this.getConditions().fromDate, this.getConditions().toDate, monthlyReportMaxDays );
        this.loadSiteTypes();
        this.loadCategories();
        this.conversionStatuses = this.checkboxService.initCheckboxes( this.conversionStatus );
    }

    showReport() {
        this.isLoading = true;
        this.isFailed = false;

        let selectedStatuses: Checkbox[] = this.checkboxFilterPipe.transform( this.conversionStatuses );
        
        let selectedSiteTypes: string = this.itemValuesPipe.transform( this.selectedSiteTypes, apiParamValueSeparator );
        let selectedSiteCategories: string = this.itemValuesPipe.transform( this.selectedSiteCategories, apiParamValueSeparator );

        if ( this.conditions.selectedPeriodBase == this.periodBase.conversionDate ) {
            this.publisherSiteReportTableColumnNames = reportHeaderByConversionDate;
        } else {
            this.publisherSiteReportTableColumnNames = reportHeaderByConfirmationDate;
        }

        this.reportService.getPublisherSiteReport( this.conditions, selectedSiteTypes,
                selectedSiteCategories, selectedStatuses ).subscribe(
            ( report: PublisherSiteReport ) => {
                this.isLoading = false;
                this.reportItems = report.reportItems;
                this.summary = report.totalReport;
                this.drawTable();
                let x : SiteStatusIconClassPipe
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
        this.summary.siteName = 'TOTAL:';
        this.reportItems.push( this.summary );
        this.exportTableToCSV( this.reportItems, this.publisherSiteReportTableColumnNames,
            this.conditions.fromDate, this.conditions.toDate, exportFileLocalizationNames.publisherSiteReport );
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

    setTablePageSize( size: number ): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }
}
