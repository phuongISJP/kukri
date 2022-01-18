import { Component } from '@angular/core';
import {
    MonthlyReports,
    MonthlyReport,
    MonthlyReportConditions,
    GoogleTableOptions,
    BaseReport,
    ItemGroup,
    Item
} from '../../../../shared/models';
import {
    reportColumnName,
    reportColumnType,
    monthlyReportTableColumnNames,
    monthlyReportTableColumnNamesByConfirmationDate,
    monthlyReportChartSeriesNames,
    reportChartSeriesByConfirmationDate,
    localStorageName,
    monthlyReportDefaultFromMonthsBefore,
    exportFileLocalizationNames,
    columnNameForChangeTitle,
    tablePageSizes,
    numberOfElementComparisonReportGroup,
    periodBase,
    conversionStatus
} from '../../../../shared/constants';
import {
    ReportService,
    CampaignService,
    SiteService,
    CreativeService,
    GoogleChartsService,
    DateRangePickerService,
    MomentService,
    FileService,
    LocalizationService,
    CountryService,
    PublisherAccountService
} from '../../../../shared/services';
import { MonthBasedReportComponent } from '../month-based-report.component';
import { TranslateService } from '@ngx-translate/core';

@Component( {
    templateUrl: 'monthly-report.component.html',
    styleUrls: ['./monthly-report.component.css']
} )

export class MonthlyReportComponent extends MonthBasedReportComponent {
    conditions: MonthlyReportConditions;
    periodBase = periodBase;
    // Google charts table
    report: MonthlyReport[];
    comparisonReport: MonthlyReport[];
    changeAmount: BaseReport[] = [];
    changeRate: BaseReport[] = [];
    tableOptions: GoogleTableOptions;
    bothReportAndComparedReport: MonthlyReport[];
    reportForDownloading: any[];

    // Google charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    chartSeriesNames: string[];
    comparisonChartSeriesName: string;
    chartOptions: any;
    currentTablePageSize: number;
    exportFileLocalizationNames = exportFileLocalizationNames;
    monthlyReportTableColumnNames: string[] = [];
    constructor( creativeService: CreativeService,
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

        this.chartMajorAxis = reportColumnName[reportColumnName.month];
        this.chartSeriesName = reportColumnName[reportColumnName.conversions];
        this.comparisonChartSeriesName = reportColumnName[reportColumnName.clicks];
        this.dateTypeForSelector = [
            new ItemGroup(periodBase.conversionDate),
            new ItemGroup(periodBase.confirmationDate)
        ];
        this.selectedConversionStatus = new Item( conversionStatus.all ) ;
        this.selectedDateType = new Item(periodBase.conversionDate);
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.monthlyReport );
        this.initMonthRangePicker( this.conditions.fromMonth, this.conditions.toMonth );
        this.initComparisonMonthRangePicker( this.conditions.compareFromMonth, this.conditions.compareToMonth );
        this.loadCampaigns();
        this.updateReportTableAndChartOnLanguageChange();
        this.loadZoneId();
        this.initConversionStatus();
    }

    initConditions() {
        let fromDate: string = this.momentService.getMonthMonthsBefore( monthlyReportDefaultFromMonthsBefore );
        let toDate: string = this.momentService.getMonthToday();
        this.conditions = new MonthlyReportConditions( fromDate, toDate );
    }

    onComparisonChartSeriesChanged( selectedChartComparisonSeriesName: string ) {
        this.comparisonChartSeriesName = selectedChartComparisonSeriesName;
        this.drawComparisonChart();
    }

    onChartSeriesChanged( selectedChartSeriesName: string ) {
        this.chartSeriesName = selectedChartSeriesName;

        if ( this.conditions.isMonthRangeComparison ) {
            this.comparisonChartSeriesName = selectedChartSeriesName;
        }

        this.drawComparisonChart();
    }

    showReport() {
        this.isLoading = true;
        if ( this.conditions.selectedPeriodBase == this.periodBase.confirmationDate ) {
            this.monthlyReportTableColumnNames = monthlyReportTableColumnNamesByConfirmationDate;
            this.chartSeriesNames = reportChartSeriesByConfirmationDate;
            this.chartSeriesName = reportColumnName[reportColumnName.conversions];
            this.comparisonChartSeriesName = reportColumnName[reportColumnName.reward];
        } else {
            this.monthlyReportTableColumnNames = monthlyReportTableColumnNames;
            this.chartSeriesNames = monthlyReportChartSeriesNames;
        }
        this.reportService.getMonthlyReport( this.siteService.getCurrentSiteId(), this.conditions, this.conditions.isMonthRangeComparison, this.zoneId ).subscribe(
            ( monthlyReports: MonthlyReports ) => {
                this.report = monthlyReports.report;
                this.saveConditions( localStorageName.monthlyReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isLoading = false;
                    return;
                }

                this.isInMonthRangeComparison = Object.keys( monthlyReports.comparisonReport ).length > 0 ? this.conditions.isMonthRangeComparison : false;
                if ( this.isInMonthRangeComparison ) {
                    this.comparisonReport = monthlyReports.comparisonReport;
                    this.changeAmount = monthlyReports.changeAmount;
                    this.changeRate = monthlyReports.changeRate;
                    this.comparisonChartSeriesName = reportColumnName[reportColumnName.conversions];
                    this.bothReportAndComparedReport = this.googleChartsService.createComparisonReportDataTable( this.report, this.comparisonReport, this.changeAmount, this.changeRate, columnNameForChangeTitle.month );
                    this.reportForDownloading = this.googleChartsService.createComparisonReportForDownloadingFromDataTable( this.bothReportAndComparedReport.slice() );
                } else {
                    this.reportForDownloading = this.comparisonReport = monthlyReports.report;
                }

                this.drawTable();
                this.drawComparisonChart();
                this.setTablePageSize( tablePageSizes[0] );
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    drawTable() {
        if ( this.isInMonthRangeComparison ) {
            this.tableOptions = this.googleChartsService.getTableOptions( this.bothReportAndComparedReport, this.monthlyReportTableColumnNames, this.isInMonthRangeComparison );
        } else {
            this.tableOptions = this.googleChartsService.getTableOptions( this.report, this.monthlyReportTableColumnNames );
        }
    }

    drawComparisonChart() {
        let isColumnPercentageType: boolean = reportColumnType.percentage.indexOf( this.chartSeriesName ) >= 0;
        let isComparisonColumnPercentageType: boolean = reportColumnType.percentage.indexOf( this.comparisonChartSeriesName ) >= 0;
        this.chartOptions = this.googleChartsService.getComparisonChartOptions(
            this.report,
            this.comparisonReport,
            this.conditions.fromMonth,
            this.conditions.toMonth,
            this.conditions.compareFromMonth,
            this.conditions.compareToMonth,
            this.momentService.longMonthFormat,
            this.chartMajorAxis,
            this.chartSeriesName,
            this.comparisonChartSeriesName,
            isColumnPercentageType,
            isComparisonColumnPercentageType,
            this.isInMonthRangeComparison )
    }

    setTablePageSize( size: number ): void {
        if ( this.changeRate && this.isInMonthRangeComparison ) {
            if ( size > this.changeRate.length ) {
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

    updateReportTableAndChartOnLanguageChange() {
        this.translateService.onLangChange.subscribe( () => {
            if ( this.tableOptions ) {
                if ( this.isInMonthRangeComparison ) {
                    this.bothReportAndComparedReport = this.googleChartsService.createComparisonReportDataTable( this.report, this.comparisonReport, this.changeAmount, this.changeRate, columnNameForChangeTitle.month );
                    this.reportForDownloading = this.googleChartsService.createComparisonReportForDownloadingFromDataTable( this.bothReportAndComparedReport.slice() );
                }
                this.drawTable();
                this.drawComparisonChart();
            }
        } );
    }

    changePendingStatusToAll() {
        if ( this.conditions.selectedConversionStatus == conversionStatus.pending ) {
            this.conditions.selectedConversionStatus = conversionStatus.all;
            this.selectedConversionStatus = new Item(conversionStatus.all);
        }
    }

    initConversionStatus() {
        this.countryService.hasAprrovedAndPendingForMerchantPayment().subscribe(isPendingAndApprovedForMerchantPayment => {
            this.isPendingAndApprovedForMerchantPayment = isPendingAndApprovedForMerchantPayment;
            this.conversionStatuses.push(new ItemGroup(this.conversionStatus.all));
            this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approved));
            if (this.isPendingAndApprovedForMerchantPayment && this.conditions.selectedPeriodBase == periodBase.confirmationDate ) {
                this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approvedAndPendingForMerchant));
            }
            this.conversionStatuses.push(new ItemGroup(this.conversionStatus.pending));
            this.conversionStatuses.push(new ItemGroup(this.conversionStatus.rejected));
        },
            error => {
                this.conversionStatuses.push(new ItemGroup(this.conversionStatus.all));
                this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approved));
                this.conversionStatuses.push(new ItemGroup(this.conversionStatus.pending));
                this.conversionStatuses.push(new ItemGroup(this.conversionStatus.rejected));
            });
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

    changeConversionStatusSelectorForConversionDate(){
        this.conversionStatuses =[];
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.all));
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approved));
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.pending));
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.rejected));
        if(this.conditions.selectedConversionStatus == this.conversionStatus.approvedAndPendingForMerchant){
            this.conditions.selectedConversionStatus = this.conversionStatus.all;
            this.selectedConversionStatus = new Item(this.conversionStatus.all);
        }
    }

    changeConversionStatusSelectorForConfirmationDate(){
        this.conversionStatuses = [];
        this.conversionStatuses.push(new ItemGroup(conversionStatus.all));
        this.conversionStatuses.push(new ItemGroup(conversionStatus.approved));
        if( this.isPendingAndApprovedForMerchantPayment ){
            this.conversionStatuses.push(new ItemGroup(conversionStatus.approvedAndPendingForMerchant));
        }
        this.conversionStatuses.push(new ItemGroup(conversionStatus.rejected));
    }
}