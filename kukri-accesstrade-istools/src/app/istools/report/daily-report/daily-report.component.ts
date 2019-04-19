import { Component } from '@angular/core';
import {
    apiParamValueSeparator,
    conversionStatusNames,
    dailyReportTableColumnNamesByConfirmationDate,
    dailyReportTableColumnNamesByConversionDate,
    exportFileLocalizationNames,
    maxOneYearPeriod,
    periodBase
} from '../../../shared/constants';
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
} from '../../../shared/services';
import {
    Checkbox,
    DailyReport,
    DailyReportConditions,
    DailyReportItem,
    GoogleTableOptions
} from '../../../shared/models';
import { DateBasedReportComponent } from '../date-based-report.component';
import { CheckboxFilterPipe, ItemValuesPipe } from '../../../shared/pipes';

@Component({
    selector: 'app-daily-report',
    templateUrl: './daily-report.component.html'
})
export class DailyReportComponent extends DateBasedReportComponent {
    conditions: DailyReportConditions;
    // Initialize by pre-defined constants.
    periodBase = periodBase;
    conversionStatusNames = conversionStatusNames;

    // Google charts table
    reportItems: DailyReportItem[];
    summary: DailyReportItem;
    tableOptions: GoogleTableOptions;

    selectedConversionIndex: string = '';
    currentPageSize: number;
    dailyReportTableColumnNames: string[] = [];

    conversionStatuses: Checkbox[] = [];

    constructor(
            dateRangePickerService: DateRangePickerService,
            momentService: MomentService,
            protected localizationService: LocalizationService,
            protected fileService: FileService,
            protected checkboxService: CheckboxService,
            protected checkboxFilterPipe: CheckboxFilterPipe,
            protected itemValuesPipe: ItemValuesPipe,
            protected merchantAccountService: MerchantAccountService,
            protected publisherAccountService: PublisherAccountService,
            protected campaignService: CampaignService,
            protected siteService: SiteService,
            protected reportService: ReportService,
            protected googleChartsService: GoogleChartsService,
            protected categoryService: CategoryService,
            protected publisherAgencyService: PublisherAgencyService,
            protected permissionService: PermissionService,
            protected countryService: CountryService) {
        super( dateRangePickerService, momentService, localizationService, fileService,
                merchantAccountService, publisherAccountService, campaignService,
                siteService, reportService, googleChartsService, categoryService,
                checkboxService, publisherAgencyService, permissionService, countryService );
    }

    ngOnInit(): void {
        this.checkAllCountryDataAccessPermitted();
        this.initConditions();
        console.log("timeZone : " + this.conditions.timeZone);
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate, maxOneYearPeriod );
        this.conversionStatuses = this.checkboxService.initCheckboxes( this.conversionStatus );
        this.loadSiteTypes();
        this.loadCategories();
        this.loadCampaignTypes();
        this.loadCampaignStatuses();
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new DailyReportConditions( fromDate, toDate );
        this.conditions.timeZone = this.timeZone;
    }

    showReport(): void {
        this.isLoading = true;
        this.isFailed = false;

        this.conditions = Object.assign( this.conditions, {
            selectedCountryCode: this.selectedCountryCode,
            selectedStatuses:
                this.checkboxFilterPipe.transform( this.conversionStatuses ),
            selectedCampaignTypes:
                this.checkboxFilterPipe.transform( this.campaignTypes ),
            selectedCampaignStatuses:
                this.checkboxFilterPipe.transform( this.campaignStatuses ),
            selectedPublisherIds:
                this.itemValuesPipe.transform( this.selectedPublisherNames, apiParamValueSeparator ),
            selectedMerchantIds:
                this.itemValuesPipe.transform( this.selectedMerchantNames, apiParamValueSeparator ),
            selectedSiteIds:
                this.itemValuesPipe.transform( this.selectedSiteNames, apiParamValueSeparator ),
            selectedSiteTypes:
                this.itemValuesPipe.transform( this.selectedSiteTypes, apiParamValueSeparator ),
            selectedSiteCategories:
                this.itemValuesPipe.transform( this.selectedSiteCategories, apiParamValueSeparator ),
            selectedCampaignIds:
                this.itemValuesPipe.transform( this.selectedCampaignNames, apiParamValueSeparator ),
            selectedCampaignCategories:
                this.itemValuesPipe.transform( this.selectedCampaignCategories, apiParamValueSeparator )
        });

        if ( this.conditions.selectedPeriodBase == this.periodBase.conversionDate ) {
            this.dailyReportTableColumnNames = dailyReportTableColumnNamesByConversionDate;
        } else {
            this.dailyReportTableColumnNames = dailyReportTableColumnNamesByConfirmationDate;
        }

        this.reportService.getDailyReport( this.conditions ).subscribe(
            ( dailyReport: DailyReport ) => {
                this.reportItems = dailyReport.reportItems;
                this.summary = dailyReport.summary;
                this.isLoading = false;

                this.drawTable();
            },
            error => {
                this.reportItems = [];
                this.summary = null;
                this.processError( error );
            }
        );
    }

    exportDailyReportToCSV() : void {
        this.summary.date = this.localizationService.localize( 'TOTAL' ) + ':';
        this.exportTableToCSV( this.reportItems.concat( this.summary ), this.dailyReportTableColumnNames,
                this.conditions.fromDate, this.conditions.toDate, exportFileLocalizationNames.dailyReport);
    }

    toggleConversion( targetConversionIndex: string ): void {
        if (this.selectedConversionIndex != targetConversionIndex) {
            this.selectedConversionIndex = targetConversionIndex;
        } else {
            this.selectedConversionIndex = '';
        }
    }

    drawTable(): void {
        this.tableOptions = this.googleChartsService.getTableOptions( this.reportItems, this.dailyReportTableColumnNames );
        this.tableOptions.options['frozenColumns'] = 1;
        this.currentPageSize = this.tableOptions.options.pageSize;
    }

    setTablePageSize( size: number ): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }
}