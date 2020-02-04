import { GoogleTableOptions, Report } from '../../shared/models';
import { Observable } from 'rxjs';
import { BaseReportComponent } from './base-report.component';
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
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService
} from '../../shared/services';
import {
    periodBase,
    conversionStatusNames,
    defaultTableOption
} from '../../shared/constants';

export class DateBasedReportComponent<M> extends BaseReportComponent{
    dateRangePicker: any;
    compareDateRangePicker: any;
    isInDateRangeComparison: boolean;

    // Google charts table
    reportItems: M[];
    summary: M;
    tableOptions: GoogleTableOptions;
    tableColumnNames: string[] = [];
    
    // Initialize by pre-defined constants.
    periodBase = periodBase;
    conversionStatusNames = conversionStatusNames;
    currentPageSize: number;
    currencyCode: string;
    tableOption = defaultTableOption;

    constructor(
        protected dateRangePickerService: DateRangePickerService,
        protected momentService: MomentService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected merchantAccountService: MerchantAccountService,
        protected publisherAccountService: PublisherAccountService,
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected reportService: ReportService,
        protected googleChartsService: GoogleChartsService,
        protected categoryService: CategoryService,
        protected checkboxService: CheckboxService,
        protected publisherAgencyService: PublisherAgencyService,
        protected countryService: CountryService ) {
        super( localizationService, fileService, merchantAccountService, publisherAccountService, campaignService, siteService, reportService, googleChartsService, categoryService, checkboxService, publisherAgencyService, countryService );
    }

    initDateRangePicker( fromDate: string, toDate: string, dailyReportMaxDays: number ): void {
        this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate, dailyReportMaxDays );
    }

    initComparisonDateRangePicker( compareFromDate: string, compareToDate: string, dailyReportMaxDays: number ): void {
        this.compareDateRangePicker = this.dateRangePickerService.generateOptions( compareFromDate, compareToDate, dailyReportMaxDays );
    }

    onDateRangeSelected( momentRange: any ): void {
        this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.toDate = this.momentService.formatDate( momentRange.end );
    }

    onCompareDateRangeSelected( momentRange: any ): void {
        this.conditions.compareFromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.compareToDate = this.momentService.formatDate( momentRange.end );
    }

    drawTable( ): void {
        this.tableOptions = this.googleChartsService.getTableOptions( this.reportItems, this.tableColumnNames );
        this.tableOptions.options['frozenColumns'] = this.tableOption;
        this.currentPageSize = this.tableOptions.options.pageSize;
    } 
    
    loadReportItems<R extends Report<M>>( reportDetail: Observable<R>, doNextHasDataReport, doNextEmptyReport ): void {
        this.isLoading = true;
        reportDetail.subscribe(
            report => {
                this.reportItems = report.reportItems;
                this.summary = report.summary;
                this.currencyCode = report.currency;
                this.isLoading = false;
                doNextHasDataReport();
            },
            error => {
                doNextEmptyReport();
                this.processError( error );
            });
    }

    setTablePageSize( size: number ): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    doNextEmptyReport(): void{
        this.reportItems = [];
        this.summary = null;
    }
}
