import { Component } from '@angular/core';
import {
    apiParamValueSeparator,
    dailyReportTableColumnNamesByConfirmationDate,
    dailyReportTableColumnNamesByConversionDate,
    exportFileLocalizationNames,
    maxOneYearPeriod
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
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService
} from '../../../shared/services';
import {
    Checkbox,
    DailyReport,
    DailyReportConditions,
    DailyReportItem
} from '../../../shared/models';
import { DateBasedReportComponent } from '../date-based-report.component';
import { CheckboxFilterPipe, ItemValuesPipe } from '../../../shared/pipes';

@Component( {
    selector: 'app-daily-report',
    templateUrl: './daily-report.component.html'
})
export class DailyReportComponent extends DateBasedReportComponent<DailyReportItem> {
    conditions: DailyReportConditions;
    selectedConversionIndex: string = '';
    conversionStatuses: Checkbox[] = [];
    callDoNextHasDataReport = () => this.doNextHasDataReport();
    callDoNextEmptyReport = () => this.doNextEmptyReport();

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
        protected countryService: CountryService ) {
        super( dateRangePickerService, momentService, localizationService, fileService,
            merchantAccountService, publisherAccountService, campaignService,
            siteService, reportService, googleChartsService, categoryService,
            checkboxService, publisherAgencyService, countryService );
    }

    ngOnInit(): void {
        this.getCountriesAndSetDefaultSelectedCountryCode();
        this.initConditions();
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate, maxOneYearPeriod );
        this.conversionStatuses = this.checkboxService.initCheckboxes( this.conversionStatus );
        this.loadNonEmptySiteTypes();
        this.loadCategories();
        this.loadCampaignTypes();
        this.loadCampaignStatuses();
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new DailyReportConditions( fromDate, toDate );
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
            this.tableColumnNames = dailyReportTableColumnNamesByConversionDate;
        } else {
            this.tableColumnNames = dailyReportTableColumnNamesByConfirmationDate;
        }
        this.loadReportItems( this.reportService.getDailyReport( this.conditions, this.findZoneId() ), this.callDoNextHasDataReport, this.callDoNextEmptyReport );
    }

    exportDailyReportToCSV(): void {
        this.summary.date = this.localizationService.localize( 'TOTAL' ) + ':';
        this.exportTableToCSV( this.reportItems.concat( this.summary ), this.tableColumnNames,
            this.conditions.fromDate, this.conditions.toDate, exportFileLocalizationNames.dailyReport );
    }

    toggleConversion( targetConversionIndex: string ): void {
        if ( this.selectedConversionIndex != targetConversionIndex ) {
            this.selectedConversionIndex = targetConversionIndex;
        } else {
            this.selectedConversionIndex = '';
        }
    }

    getTableOption(): void {
        this.tableOption = 1;
    }

    doNextHasDataReport(): void{
        this.getTableOption();
        this.drawTable();
    }
}