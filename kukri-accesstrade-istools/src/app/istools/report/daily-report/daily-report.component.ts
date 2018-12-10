import { Component, OnInit } from '@angular/core';
import {
    periodBase,
    conversionStatusNames,
    exportFileLocalizationNames,
    dailyReportTableColumnNamesByConversionDate,
    dailyReportTableColumnNamesByConfirmationDate,
    monthlyReportMaxDays,
    apiParamValueSeparator
} from '../../../shared/constants';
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
    GoogleChartsService,
    CategoryService
} from '../../../shared/services';
import {
    DailyReportConditions,
    DailyReport,
    DailyReportItem,
    Item,
    ItemGroup,
    Checkbox,
    GoogleTableOptions
} from '../../../shared/models';
import {
    DateBasedReportComponent
} from '../date-based-report.component';
import {
    CheckboxFilterPipe,
    ItemValuesPipe
} from '../../../shared/pipes';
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

    siteTypes: Item[] = [];
    categories: ItemGroup[] = [];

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
            protected categoryService: CategoryService ) {
        super( dateRangePickerService, momentService, localizationService, fileService,
                merchantAccountService, publisherAccountService, campaignService,
                siteService, reportService, googleChartsService, categoryService,
                checkboxService );
    }

    ngOnInit(): void {
        this.initConditions();
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate, monthlyReportMaxDays );

        this.conversionStatuses = this.checkboxService.initCheckboxes( this.conversionStatus );
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new DailyReportConditions( fromDate, toDate );
        this.siteService.getSiteTypes().subscribe(
                ( siteTypes: Item[] ) => {
                    this.siteTypes = siteTypes;
                    this.translateSiteTypeNames();
                }
            );
        this.categoryService.getCategories().subscribe( categories => {
                    this.categories = categories;
            } );
    }

    showReport(): void {
        this.isLoading = true;
        this.isFailed = false;

        this.conditions.selectedStatuses =
            this.checkboxFilterPipe.transform( this.conversionStatuses );
        this.conditions.selectedPublisherIds =
            this.itemValuesPipe.transform( this.selectedPublisherNames, apiParamValueSeparator );
        this.conditions.selectedMerchantIds =
            this.itemValuesPipe.transform( this.selectedMerchantNames, apiParamValueSeparator );
        this.conditions.selectedSiteIds =
            this.itemValuesPipe.transform( this.selectedSiteNames, apiParamValueSeparator );
        this.conditions.selectedSiteTypes =
            this.itemValuesPipe.transform( this.selectedSiteTypes, apiParamValueSeparator );
        this.conditions.selectedSiteCategories =
            this.itemValuesPipe.transform( this.selectedSiteCategories, apiParamValueSeparator );
        this.conditions.selectedCampaignIds =
            this.itemValuesPipe.transform( this.selectedCampaignNames, apiParamValueSeparator );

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
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    exportDailyReportToCSV() : void {
        this.summary.date = 'TOTAL:';
        this.reportItems.push(this.summary);
        this.exportTableToCSV(this.reportItems, this.dailyReportTableColumnNames,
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

    translateSiteTypeNames(): void {
        this.siteTypes.forEach( siteType => siteType.name = this.localizationService.localize( siteType.name ) );
    }
}