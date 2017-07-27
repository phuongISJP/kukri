import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { DailyReports, DailyReport, DailyReportConditions } from '../../../../shared/models';
import {
    dailyReportChartSeriesNames,
    reportColumnName,
    reportColumnType,
    dailyReportTableColumnNames,
    localStorageName,
    dailyReportDefaultFromDateDaysBeforeToday,
    tablePageSizes,
    exportFileLocalizationNames,
    periodExportLocalizationNames,
    fractionalDigitCountInExportedReport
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
    FileService
} from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';
import { LangChangeEvent, TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'daily-report.component.html'
})

export class DailyReportComponent extends DateBasedReportComponent {
    conditions: DailyReportConditions;
    dailyReportTableColumnNames = dailyReportTableColumnNames;
    exportFileLocalizationNames = exportFileLocalizationNames;
    // Goolge charts table
    report: DailyReport[];
    comparisonReport: DailyReport[];
    tableOptions: any;

    // Goolge charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    chartSeriesNames: string[];
    comparisonChartSeriesName: string;
    chartOptions: any;
    currentTablePageSize: number;
    tablePageSizes = tablePageSizes;
    constructor(
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        private translate: TranslateService,
        protected googleChartsService: GoogleChartsService,
        protected reportService: ReportService,
        protected localizationService: LocalizationService,
        protected fileService: FileService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService );

        this.chartMajorAxis = reportColumnName[reportColumnName.date];
        this.chartSeriesName = reportColumnName[reportColumnName.conversions];
        this.comparisonChartSeriesName = reportColumnName[reportColumnName.conversions];
        this.chartSeriesNames = dailyReportChartSeriesNames;


    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.dailyReport );
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.initComparisonDateRangePicker( this.conditions.compareFromDate, this.conditions.compareToDate );
        this.loadCampaigns();
        this.updateReportTableAndChartOnLanguageChange();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( dailyReportDefaultFromDateDaysBeforeToday );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new DailyReportConditions( fromDate, toDate );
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
        this.isLoading = true;

        this.reportService.getDailyReport( this.siteService.getCurrentSiteId(), this.conditions, this.conditions.isDateRangeComparison ).subscribe(
            ( dailyReports: DailyReports ) => {
                this.report = dailyReports.report;
                this.saveConditions( localStorageName.dailyReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isLoading = false;
                    return;
                }

                this.isInDateRangeComparison = this.conditions.isDateRangeComparison;
                if ( this.isInDateRangeComparison ) {
                    this.comparisonReport = dailyReports.comparisonReport;
                    this.comparisonChartSeriesName = reportColumnName[reportColumnName.conversions];
                } else {
                    this.comparisonReport = dailyReports.report;
                    this.comparisonChartSeriesName = reportColumnName[reportColumnName.clicks];
                }
                this.drawTable();
                this.drawComparisonChart();

                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    drawTable() {
        this.tableOptions = this.googleChartsService.getTableOptions( this.report, dailyReportTableColumnNames );
        this.currentTablePageSize = this.tableOptions.options.pageSize;
    }

    setTablePageSize(size: number): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    exportTableToCSV(): void {
        let dataTableHeader: string[]  = dailyReportTableColumnNames.slice();
        let dataArrayTableToExport: string[][] = this.googleChartsService.jsonArrayToDataTable(this.report, dailyReportTableColumnNames);
        this.reportService.roundNumericReportData(dataArrayTableToExport, fractionalDigitCountInExportedReport);
        this.localizationService.localizeMultiple(dataTableHeader);
        dataArrayTableToExport.unshift(dataTableHeader);

        let localizationParameters: {[key:string] : string } = {};
        localizationParameters [periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
        localizationParameters [periodExportLocalizationNames.periodTo] = this.conditions.toDate;

        this.localizationService.localizeWithParameters(exportFileLocalizationNames.dailyReport, localizationParameters).subscribe(
            fileName => {
                this.fileService.downloadCSVFile(dataArrayTableToExport, fileName);
            });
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
            this.isInDateRangeComparison );

    }

    updateReportTableAndChartOnLanguageChange(){
        this.translate.onLangChange.subscribe((params: LangChangeEvent) => {
            if(this.tableOptions){
                this.drawTable();
                this.drawComparisonChart();
            }
        });
    }



}