import { Component } from "@angular/core";
import {
    CampaignService,
    CategoryService,
    CheckboxService,
    CountryService,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    MerchantAccountService,
    MomentService,
    PermissionService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService
} from "../../../shared/services";
import {
    apiParamValueSeparator,
    conversionStatusNames as CONVERSION_STATUS_NAMES,
    exportFileLocalizationNames,
    maxOneYearPeriod,
    notSelectedItem,
    periodBase as PERIOD_BASE,
    reportHeaderByConfirmationDate,
    reportHeaderByConversionDate
} from "../../../shared/constants";
import { DateBasedReportComponent } from "../date-based-report.component";
import {
    Checkbox,
    GoogleTableOptions,
    SiteReport,
    SiteReportConditions,
    SiteReportItem
} from "../../../shared/models/";
import { CheckboxFilterPipe, ItemValuesPipe } from "../../../shared/pipes/";

@Component( {
    templateUrl: 'site-report.component.html'
} )

export class SiteReportComponent extends DateBasedReportComponent {
    conditions: SiteReportConditions;
    periodBase = PERIOD_BASE;
    conversionStatusNames = CONVERSION_STATUS_NAMES;

    // Google charts table
    reportItems: SiteReportItem[];
    summary: SiteReportItem;
    tableOptions: GoogleTableOptions;
    siteReportTableColumnNames: string[] = [];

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
                 protected publisherAgencyService: PublisherAgencyService,
                 private itemValuesPipe: ItemValuesPipe,
                 protected permissionService: PermissionService,
                 protected countryService: CountryService) {
        super( dateRangePickerService, momentService, localizationService, fileService,
            merchantAccountService, publisherAccountService, campaignService,
            siteService, reportService, googleChartsService, categoryService, checkboxService,
            publisherAgencyService, permissionService, countryService );
    }

    ngOnInit(): void {
        this.checkAllCountryDataAccessPermitted();
        this.initConditions();
        console.log("timeZone : " + this.conditions.timeZone);
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate, maxOneYearPeriod );
        this.loadSiteTypes();
        this.loadCategories();
        this.loadCampaignTypes();
        this.loadCampaignStatuses();
        this.conversionStatuses = this.checkboxService.initCheckboxes( this.conversionStatus );
        this.loadPublisherAgency();
        this.selectedPublisherAgency = notSelectedItem;
    }

    showReport() {
        this.isLoading = true;
        this.isFailed = false;
        this.conditions = Object.assign(this.conditions, {
            selectedCountryCode: this.selectedCountryCode,
            selectedStatuses: this.checkboxFilterPipe.transform( this.conversionStatuses ),
            selectedPublishers: this.itemValuesPipe.transform( this.selectedPublisherNames, apiParamValueSeparator ),
            selectedSites: this.itemValuesPipe.transform( this.selectedSiteNames, apiParamValueSeparator ),
            selectedSiteTypes: this.itemValuesPipe.transform( this.selectedSiteTypes, apiParamValueSeparator ),
            selectedSiteCategories: this.itemValuesPipe.transform( this.selectedSiteCategories, apiParamValueSeparator ),
            selectedMerchants: this.itemValuesPipe.transform( this.selectedMerchantNames, apiParamValueSeparator ),
            selectedCampaigns: this.itemValuesPipe.transform( this.selectedCampaignNames, apiParamValueSeparator ),
            selectedCampaignTypes: this.checkboxFilterPipe.transform( this.campaignTypes ),
            selectedCampaignCategories: this.itemValuesPipe.transform( this.selectedCampaignCategories, apiParamValueSeparator ),
            selectedCampaignStatuses: this.checkboxFilterPipe.transform( this.campaignStatuses )
        }); 
        if ( this.conditions.selectedPeriodBase == this.periodBase.conversionDate ) {
            this.siteReportTableColumnNames = reportHeaderByConversionDate;
        } else {
            this.siteReportTableColumnNames = reportHeaderByConfirmationDate;
        }

        this.reportService.getSiteReport( this.conditions ).subscribe(
            ( report: SiteReport ) => {
                this.isLoading = false;
                this.reportItems = report.reportItems;
                this.summary = report.summary;
                this.concatenatePublisherName();
                this.drawTable();
            },
            error => {
                this.reportItems = [];
                this.summary = null;
                this.processError( error );
            }
        )

    }

    drawTable(): void {
        this.tableOptions = this.googleChartsService.getTableOptions( this.reportItems, this.siteReportTableColumnNames );
        this.tableOptions.options[ 'frozenColumns' ] = 2;
        this.currentPageSize = this.tableOptions.options.pageSize;
    }

    exportReportToCSV(): void {
        this.summary.siteName = this.localizationService.localize( 'TOTAL' ) + ':';
        this.exportTableToCSV( this.reportItems.concat( this.summary ), this.siteReportTableColumnNames,
            this.conditions.fromDate, this.conditions.toDate, exportFileLocalizationNames.siteReport );
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new SiteReportConditions( fromDate, toDate );
        this.conditions.timeZone = this.timeZone;
    }

    initDateRangePicker( fromDate: string, toDate: string, maxPeriodDays: number ): void {
        this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate, maxPeriodDays );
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
