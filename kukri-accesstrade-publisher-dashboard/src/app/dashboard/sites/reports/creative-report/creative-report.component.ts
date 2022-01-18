import { Component } from '@angular/core';
import {
    CreativeReport,
    CreativeReportConditions,
    GoogleTableOptions,
    Item,
    ItemGroup
} from '../../../../shared/models';
import {
    googleChartsBarChart,
    reportColumnType,
    reportColumnName,
    creativeReportChartSeriesNames,
    reportChartSeriesByConfirmationDate,
    localStorageName,
    defaultPeriodForDailyReport,
    exportFileLocalizationNames,
    creativeReportTableColumnNames,
    creativeReportTableColumnNamesByConfirmationDate,
    periodBase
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

@Component( {
    templateUrl: 'creative-report.component.html',
    styleUrls: ['./creative-report.component.css']
})

export class CreativeReportComponent extends DateBasedReportComponent {
    conditions: CreativeReportConditions;
    periodBase = periodBase;
    // Google charts table
    report: CreativeReport[];
    tableOptions: GoogleTableOptions;

    // Google charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    chartSeriesNames: string[];
    chartOptions: any;
    barNumberOption: any = googleChartsBarChart.barNumberOption;
    isFullChartShown: boolean = false;
    currentTablePageSize: number;
    exportFileLocalizationNames = exportFileLocalizationNames;
    creativeReportTableColumnNames: string[] = [];
    numberOfCharsToBeDisplayed: number = 17;
    maxCharsCanBeDisplayed: number = 20;
    constructor(
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        private translate: TranslateService,
        protected googleChartsService: GoogleChartsService,
        protected reportService: ReportService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected countryService: CountryService,
        protected publisherAccountService: PublisherAccountService ) {
            super( creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService, countryService, publisherAccountService );
            
            this.chartMajorAxis = reportColumnName[reportColumnName.creativeDisplayedName];
            this.chartSeriesName = reportColumnName[reportColumnName.conversions];
            this.dateTypeForSelector = [
                new ItemGroup(periodBase.conversionDate),
                new ItemGroup(periodBase.confirmationDate)
            ];
        this.selectedDateType = new Item(periodBase.conversionDate);
        this.selectedConversionStatus = new Item(this.conversionStatus.all);
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.creativeReport );
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.loadCampaigns();
        this.updateReportTableAndChartOnLanguageChange();
        this.loadZoneId();
        this.initConversionStatus();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( defaultPeriodForDailyReport );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new CreativeReportConditions( fromDate, toDate );
    }

    onChartSeriesChanged( selectedChartSeriesName: string ) {
        this.chartSeriesName = selectedChartSeriesName;
        this.drawBarChart();
    }

    showFullChart() {
        this.isFullChartShown = true;
        this.drawBarChart();
    }

    showTopChart() {
        this.isFullChartShown = false;
        this.drawBarChart();
    }

    showReport() {
        this.isLoading = true;
        if ( this.conditions.selectedPeriodBase == this.periodBase.conversionDate ) {
            this.creativeReportTableColumnNames = creativeReportTableColumnNames;
            this.chartSeriesNames = creativeReportChartSeriesNames;
        } else {
            this.creativeReportTableColumnNames = creativeReportTableColumnNamesByConfirmationDate;
            this.chartSeriesNames = reportChartSeriesByConfirmationDate;
            this.chartSeriesName = reportColumnName[reportColumnName.conversions];
        }
        this.reportService.getCreativeReport( this.siteService.getCurrentSiteId(), this.conditions, this.zoneId ).subscribe(
            ( creativeReports: CreativeReport[] ) => {
                this.report = creativeReports;
                this.setCreativeNamesForReport( this.report );
                this.saveConditions( localStorageName.creativeReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isLoading = false;
                    return;
                }

                this.drawTable();
                this.drawBarChart();
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    drawTable() {
        this.tableOptions = this.googleChartsService.getCreativeTableOptions( this.report, this.creativeReportTableColumnNames );
        this.currentTablePageSize = this.tableOptions.options.pageSize;
    }

    setTablePageSize(size: number): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    drawBarChart() {
        let isColumnPercentageType: boolean = reportColumnType.percentage.indexOf( this.chartSeriesName ) >= 0;

        let maxBarNumber = Math.min( googleChartsBarChart.defaultBarNumber, this.report.length );
        if ( this.isFullChartShown ) {
            maxBarNumber = this.report.length;
        }
        this.report.forEach( creative => {
            creative.creativeDisplayedName = creative.creativeName.length > this.maxCharsCanBeDisplayed ?
                                             creative.creativeName.substring( 0, this.numberOfCharsToBeDisplayed ) + '...' :
                                             creative.creativeName;
        });
        this.chartOptions = this.googleChartsService.getBarChartOptions( this.report, this.chartMajorAxis, this.chartSeriesName, isColumnPercentageType, maxBarNumber );
    }

    private setCreativeNamesForReport(creativeReports: CreativeReport[]) {
        if ( !creativeReports ) {
            return;
        }

        for ( let i = 0; i < creativeReports.length; i++ ) {
            if ( !creativeReports[i].creativeName || creativeReports[i].creativeName.length == 0 ) {
                creativeReports[i].creativeName = creativeReports[i].creativeId.toString();
            }
        }
    }

    updateReportTableAndChartOnLanguageChange(){
        this.translate.onLangChange.subscribe(() => {
            if(this.tableOptions){
                this.drawTable();
                this.drawBarChart();
            }
        });
    }

    changePendingStatusToAll() {
        if ( this.conditions.selectedConversionStatus == this.conversionStatus.pending ) {
            this.conditions.selectedConversionStatus = this.conversionStatus.all;
            this.selectedConversionStatus = new Item(this.conversionStatus.all);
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
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.all));
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approved));
        if(this.isPendingAndApprovedForMerchantPayment ){
            this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approvedAndPendingForMerchant));
        }
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.rejected));
    }
}