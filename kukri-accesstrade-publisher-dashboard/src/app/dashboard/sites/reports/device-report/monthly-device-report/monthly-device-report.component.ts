import { Component } from '@angular/core';
import {
    MonthlyDeviceReport,
    MonthlyDeviceReportConditions,
    GoogleTableOptions
} from '../../../../../shared/models';
import {
    reportColumnName,
    localStorageName,
    exportFileLocalizationNames,
    monthlyDeviceReportTableColumnNames,
    monthlyDeviceReportTableColumnNamesByConfirmationDate,
    monthlyDeviceReportChartSeriesNames,
    reportChartSeriesByConfirmationDate,
    monthlyReportDefaultFromMonthsBefore
} from '../../../../../shared/constants';
import {
    ReportService,
    CampaignService,
    SiteService,
    CreativeService,
    GoogleChartsService,
    DateRangePickerService,
    MomentService,
    LocalizationService,
    FileService,
    CountryService,
    PublisherAccountService
} from '../../../../../shared/services';
import { MonthBasedReportComponent } from '../../month-based-report.component';
import { TranslateService } from '@ngx-translate/core';
import { periodBase } from '../../../../../shared/constants/reports/report-conditions';
import { DeviceDetectorService } from 'ngx-device-detector';

@Component( {
    templateUrl: 'monthly-device-report.component.html'
})

export class MonthlyDeviceReportComponent extends MonthBasedReportComponent {
    conditions: MonthlyDeviceReportConditions;
    needToBeFlattenedReportPropertyName: string = "report";
    periodBase = periodBase;
    // Goolge charts table
    report: MonthlyDeviceReport[];
    tableOptions: GoogleTableOptions;

    // Goolge charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    comparisonChartSeriesName: string;
    chartSeriesNames: string[];
    chartOptions: any;
    comparisonChartOptions: any;
    currentTablePageSize: number;
    monthlyDeviceReportTableColumnNames: string[] = [];
    exportFileLocalizationNames = exportFileLocalizationNames;

    constructor(
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService, 
        private translate: TranslateService,
        private deviceDetectorService: DeviceDetectorService,
        protected googleChartsService: GoogleChartsService,
        protected reportService: ReportService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected countryService: CountryService,
        protected publisherAccountService: PublisherAccountService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService, countryService, publisherAccountService );

        this.chartMajorAxis = reportColumnName[reportColumnName.month];
        this.chartSeriesName = reportColumnName[reportColumnName.impressions];
        this.comparisonChartSeriesName = reportColumnName[reportColumnName.clicks];
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.monthlyDeviceReport );
        this.initMonthRangePicker( this.conditions.fromMonth, this.conditions.toMonth );
        this.loadCampaigns();
        this.updateReportTableAndChartOnLanguageChange();
        this.loadZoneId();
    }
    
    initConditions() {
        let fromDate: string = this.momentService.getMonthMonthsBefore( monthlyReportDefaultFromMonthsBefore );
        let toDate: string = this.momentService.getMonthToday();
        this.conditions = new MonthlyDeviceReportConditions( fromDate, toDate );
        this.isSearchingConditionExpanded = !this.deviceDetectorService.isMobile();
    }

    onChartSeriesChanged( selectedChartSeriesName: string ) {
        this.chartSeriesName = selectedChartSeriesName;
        this.drawPieChart();
    }

    onComparisonChartSeriesChanged( selectedChartComparisonSeriesName: string ) {
        this.comparisonChartSeriesName = selectedChartComparisonSeriesName;
        this.drawComparisonPieChart();
    }

    showReport() {
        this.isLoading = true;
        if ( this.conditions.selectedPeriodBase == periodBase.conversionDate ) {
            this.monthlyDeviceReportTableColumnNames = monthlyDeviceReportTableColumnNames;
            this.chartSeriesNames = monthlyDeviceReportChartSeriesNames;
        } else {
            this.monthlyDeviceReportTableColumnNames = monthlyDeviceReportTableColumnNamesByConfirmationDate;
            this.chartSeriesNames = reportChartSeriesByConfirmationDate;
            this.chartSeriesName = reportColumnName[reportColumnName.conversions];
            this.comparisonChartSeriesName = reportColumnName[reportColumnName.reward];
        }
        this.reportService.getMonthlyDeviceReport( this.siteService.getCurrentSiteId(), this.conditions, this.zoneId ).subscribe(
            ( monthlyDeviceReports: MonthlyDeviceReport[] ) => {
                this.report = monthlyDeviceReports;
                this.saveConditions( localStorageName.monthlyDeviceReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isLoading = false;
                    return;
                }

                this.drawTable();
                this.drawPieChart();
                this.drawComparisonPieChart();

                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    drawTable() {
        this.tableOptions = this.googleChartsService.getMonthlyDeviceTableOptions( this.report, this.monthlyDeviceReportTableColumnNames );
        this.currentTablePageSize = this.tableOptions.options.pageSize;
    }

    drawPieChart() {
        this.chartOptions = this.googleChartsService.getMonthlyDevicePieChartOptions( this.report, this.chartMajorAxis, this.chartSeriesName );
    }

    drawComparisonPieChart() {
        this.comparisonChartOptions = this.googleChartsService.getMonthlyDevicePieChartOptions( this.report, this.chartMajorAxis, this.comparisonChartSeriesName );
    }
  
    setTablePageSize(size: number): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }
    
    updateReportTableAndChartOnLanguageChange(){
        this.translate.onLangChange.subscribe(() => {
            if(this.tableOptions){
                this.drawTable();
                this.drawComparisonPieChart();
            }
        });
    }

    changePendingStatusToAll() {
        if ( this.conditions.selectedConversionStatus == this.conversionStatus.pending ) {
            this.conditions.selectedConversionStatus = this.conversionStatus.all;
        }
    }
}
