import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { MonthlyReports, MonthlyReport, MonthlyReportConditions } from '../../../../shared/models';
import {
    googleChartsTable,
    reportColumnName,
    reportColumnType,
    monthlyReportTableColumnNames,
    monthlyReportChartSeriesNames,
    localStorageName,
    monthlyReportDefaultFromMonthsBefore,
    tablePageSizes,
    exportFileLocalizationNames,
    periodExportLocalizationNames,
    fractionalDigitCountInExportedReport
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
    LocalizationService
} from '../../../../shared/services';
import { MonthBasedReportComponent } from '../month-based-report.component';
import { TranslateService, LangChangeEvent } from 'ng2-translate';

@Component( {
    templateUrl: 'monthly-report.component.html'
})

export class MonthlyReportComponent extends MonthBasedReportComponent {
    conditions: MonthlyReportConditions;

    // Goolge charts table
    report: MonthlyReport[];
    comparisonReport: MonthlyReport[];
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

        this.chartMajorAxis = reportColumnName[reportColumnName.month];
        this.chartSeriesName = reportColumnName[reportColumnName.conversions];
        this.comparisonChartSeriesName = reportColumnName[reportColumnName.conversions];
        this.chartSeriesNames = monthlyReportChartSeriesNames;
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.monthlyReport );
        this.initMonthRangePicker( this.conditions.fromMonth, this.conditions.toMonth );
        this.initComparisonMonthRangePicker( this.conditions.compareFromMonth, this.conditions.compareToMonth );
        this.loadCampaigns();
        this.updateReportTableAndChartOnLanguageChange();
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

        this.reportService.getMonthlyReport( this.siteService.getCurrentSiteId(), this.conditions, this.conditions.isMonthRangeComparison ).subscribe(
            ( monthlyReports: MonthlyReports ) => {
                this.report = monthlyReports.report;
                this.saveConditions( localStorageName.monthlyReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isLoading = false;
                    return;
                }

                this.isInMonthRangeComparison = this.conditions.isMonthRangeComparison;
                if ( this.isInMonthRangeComparison ) {
                    this.comparisonReport = monthlyReports.comparisonReport;
                    this.comparisonChartSeriesName = reportColumnName[reportColumnName.conversions];
                } else {
                    this.comparisonReport = monthlyReports.report;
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
        this.tableOptions = this.googleChartsService.getTableOptions( this.report, monthlyReportTableColumnNames );
        this.currentTablePageSize = this.tableOptions.options.pageSize;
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

    setTablePageSize(size: number): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    exportTableToCSV(): void {
        let reportHeader: string[]  = monthlyReportTableColumnNames.slice();
        let dataArrayTableToExport: string[][] = this.googleChartsService.jsonArrayToDataTable(this.report, monthlyReportTableColumnNames);
        this.reportService.roundNumericReportData(dataArrayTableToExport, fractionalDigitCountInExportedReport);
        this.localizationService.localizeMultiple(reportHeader);
        dataArrayTableToExport.unshift(reportHeader);

        let localizationParameters: {[key:string] : string } = {};
        localizationParameters [periodExportLocalizationNames.periodFrom] = this.conditions.fromMonth;
        localizationParameters [periodExportLocalizationNames.periodTo] = this.conditions.toMonth;

        this.localizationService.localizeWithParameters(exportFileLocalizationNames.monthlyReport, localizationParameters).subscribe(
            fileName => {
                this.fileService.downloadCSVFile(dataArrayTableToExport, fileName);
            });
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