import { Component } from '@angular/core';
import {
    CustomReports,
    CustomReport,
    CustomReportConditions,
    GoogleTableOptions,
    ItemGroup,
    Item
} from '../../../../shared/models';
import {
    customReportChartSeriesNames,
    reportChartSeriesByConfirmationDate,
    reportColumnName,
    reportColumnType,
    customReportTableColumnNames,
    customReportTableColumnNamesByConfirmationDate,
    localStorageName,
    defaultPeriodForDailyReport,
    exportFileLocalizationNames,
    columnNameForChangeTitle,
    tablePageSizes,
    numberOfElementComparisonReportGroup,
    periodBase,
    deviceType
} from '../../../../shared/constants';
import {
    ReportService,
    CampaignService,
    CreativeService,
    SiteService,
    GoogleChartsService,
    DateRangePickerService,
    MomentService,
    LocalizationService,
    FileService,
    CountryService,
    PublisherAccountService
} from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';
import { TranslateService } from '@ngx-translate/core';
import { BaseReport } from '../../../../shared/models/reports/base-report.model';

@Component( {
    templateUrl: 'custom-report.component.html',
    styleUrls: ['./custom-report.component.css']
})

export class CustomReportComponent extends DateBasedReportComponent {
    conditions: CustomReportConditions;
    periodBase = periodBase;
    isDisplaySearchResult: boolean;

    // Google charts table
    report: CustomReport[];
    bothReportAndComparedReport: CustomReport[];
    changeAmount: BaseReport[] = [];
    changeRate: BaseReport[] = [];
    reportForDownloading: any[];
    comparisonReport: CustomReport[];
    tableOptions: GoogleTableOptions;

    // Google charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    chartSeriesNames: string[];
    comparisonChartSeriesName: string;
    chartOptions: any;
    currentTablePageSize: number;
    customReportTableColumnNames: string[] = [];
    exportFileLocalizationNames = exportFileLocalizationNames;
    constructor(
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        private translateService: TranslateService,
        protected googleChartsService: GoogleChartsService,
        protected reportService: ReportService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected countryService: CountryService,
        protected publisherAccountService: PublisherAccountService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService, countryService, publisherAccountService );

        this.chartMajorAxis = reportColumnName[reportColumnName.date];
        this.chartSeriesName = reportColumnName[reportColumnName.conversions];
        this.comparisonChartSeriesName = reportColumnName[reportColumnName.clicks];
        this.dateTypeForSelector = [
            new ItemGroup(periodBase.conversionDate),
            new ItemGroup(periodBase.confirmationDate)
        ];
        this.deviceTypeForSelector = [
            new ItemGroup(deviceType.all),
            new ItemGroup(deviceType.desktop),
            new ItemGroup(deviceType.android),
            new ItemGroup(deviceType.iphone),
            new ItemGroup(deviceType.androidTab),
            new ItemGroup(deviceType.ipad)
        ];
        this.selectedDeviceType =  new Item(deviceType.all);
        this.selectedDateType = new Item(periodBase.conversionDate);
        this.selectedConversionStatus = new Item(this.conversionStatus.all) ;
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.customReport );
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.initComparisonDateRangePicker( this.conditions.compareFromDate, this.conditions.compareToDate );
        this.loadCampaigns();
        this.updateReportTableAndChartOnLanguageChange();
        this.loadZoneId();
        this.initConversionStatus();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( defaultPeriodForDailyReport );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new CustomReportConditions( fromDate, toDate );
        this.isSearchingConditionExpanded = !this.googleChartsService.isSmartPhoneWidth();
    }

    onComparisonChartSeriesChanged( selectedChartComparisonSeriesName: string ) {
        this.comparisonChartSeriesName = selectedChartComparisonSeriesName;
        this.drawComparisonChart();
    }

    onChartSeriesChanged( selectedChartSeriesName: string ) {
        this.chartSeriesName = selectedChartSeriesName;

        if ( this.conditions.isDateRangeComparison ) {
            this.comparisonChartSeriesName = selectedChartSeriesName;
        }

        this.drawComparisonChart();
    }

    showReport() {
        this.isFindingReport = true;
        this.isDisplaySearchResult = true;
        if ( this.conditions.selectedPeriodBase == this.periodBase.conversionDate ) {
            this.customReportTableColumnNames = customReportTableColumnNames;
            this.chartSeriesNames = customReportChartSeriesNames;
        } else {
            this.customReportTableColumnNames = customReportTableColumnNamesByConfirmationDate;
            this.chartSeriesNames = reportChartSeriesByConfirmationDate;
            this.chartSeriesName = reportColumnName[reportColumnName.conversions];
            this.comparisonChartSeriesName = reportColumnName[reportColumnName.reward];
        }

        this.reportService.getCustomReport( this.siteService.getCurrentSiteId(), this.conditions, this.conditions.isDateRangeComparison, this.zoneId ).subscribe(
            ( customReports: CustomReports ) => {
                this.report = customReports.report;
                this.saveConditions( localStorageName.customReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isFindingReport = false;
                    return;
                }

                this.isInDateRangeComparison = Object.keys( customReports.comparisonReport ).length > 0 ? this.conditions.isDateRangeComparison : false;
                if ( this.isInDateRangeComparison ) {
                    this.comparisonReport = customReports.comparisonReport;
                    this.changeAmount = customReports.changeAmount;
                    this.changeRate = customReports.changeRate;
                    this.bothReportAndComparedReport = this.googleChartsService.createComparisonReportDataTable( this.report, this.comparisonReport, this.changeAmount, this.changeRate, columnNameForChangeTitle.date );
                    this.reportForDownloading = this.googleChartsService.createComparisonReportForDownloadingFromDataTable( this.bothReportAndComparedReport.slice() );
                    this.comparisonChartSeriesName = reportColumnName[reportColumnName.conversions];
                } else {
                    this.reportForDownloading = this.comparisonReport = customReports.report;
                }

                this.drawTable();
                this.drawComparisonChart();
                this.setTablePageSize( tablePageSizes[0] );
                this.isFindingReport = false;
            },
            error => {
                this.isFailed = true;
                this.isFindingReport = false;
            }
        );
    }

    drawTable() {
        if ( this.isInDateRangeComparison ) {
            this.tableOptions = this.googleChartsService.getTableOptions( this.bothReportAndComparedReport, this.customReportTableColumnNames, this.isInDateRangeComparison );
        }
        else {
            this.tableOptions = this.googleChartsService.getTableOptions( this.report, this.customReportTableColumnNames );
        }
    }

    setTablePageSize( size: number ): void {
        if ( this.isInDateRangeComparison ) {
            if ( this.changeRate && size > this.changeRate.length ) {
                this.tableOptions.options.pageSize = (this.changeRate.length * numberOfElementComparisonReportGroup) + (size - this.changeRate.length);
            } else {
                this.tableOptions.options.pageSize = (size * numberOfElementComparisonReportGroup);
            }
        } else {
            this.tableOptions.options.pageSize = size;
        }
        this.currentTablePageSize = size;
        this.drawTable();
    }

    drawComparisonChart() {
        let isColumnPercentageType: boolean = reportColumnType.percentage.indexOf( this.chartSeriesName ) >= 0;
        let isComparisonColumnPercentageType: boolean = reportColumnType.percentage.indexOf( this.comparisonChartSeriesName ) >= 0;
        this.chartOptions = this.googleChartsService.getComparisonChartOptions(
            this.report,
            this.comparisonReport,
            this.conditions.fromDate,
            this.conditions.toDate,
            this.conditions.compareFromDate,
            this.conditions.compareToDate,
            this.momentService.mediumDateFormat,
            this.chartMajorAxis,
            this.chartSeriesName,
            this.comparisonChartSeriesName,
            isColumnPercentageType,
            isComparisonColumnPercentageType,
            this.isInDateRangeComparison )
    }

    updateReportTableAndChartOnLanguageChange(){
        this.translateService.onLangChange.subscribe(() => {
            if(this.tableOptions){
                this.bothReportAndComparedReport = this.googleChartsService.createComparisonReportDataTable( this.report, this.comparisonReport, this.changeAmount, this.changeRate, columnNameForChangeTitle.date );
                this.drawTable();
                this.drawComparisonChart();
                this.reportForDownloading = this.googleChartsService.createComparisonReportForDownloadingFromDataTable( this.bothReportAndComparedReport.slice() );
            }
        });
    }

    changePendingStatusToAll() {
        if ( this.conditions.selectedConversionStatus == this.conversionStatus.pending ) {
            this.conditions.selectedConversionStatus = this.conversionStatus.all;
            this.selectedConversionStatus = new Item(this.conversionStatus.all);
        }
    }

    onStatusChanged( selectedStatus: Item ) {
        this.selectedConversionStatus = selectedStatus;
        this.conditions.selectedConversionStatus = selectedStatus.name;
    }
    
    onDateTypeChanged(selectedDateType : Item){
        this.selectedDateType = selectedDateType;
        this.conditions.selectedPeriodBase = selectedDateType.name;
        this.changeConversionStatusSelector();
    }

    changeConversionStatusSelector(){
        if( this.conditions.selectedPeriodBase == periodBase.conversionDate){
            this.changeConversionStatusSelectorForConversionDate();
        } else if( this.conditions.selectedPeriodBase == periodBase.confirmationDate){
            this.changeConversionStatusSelectorForConfirmationDate();
             this.changePendingStatusToAll();
        }
    }

    onDeviceTypeChanged(deviceType: Item){
        this.selectedDeviceType = deviceType;
        this.conditions.selectedDeviceType = deviceType.name;
    }

}