import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { DailyReports, DailyReport, Campaign, ItemGroup, DailyReportConditions } from '../../../../shared/models';
import { dailyReportChartSeriesNames, dailyReportColumnName, dailyReportColumnType, dailyReportTableColumnNames, localStorageName, dailyReportDefaultFromDateDaysBeforeToday } from '../../../../shared/constants';
import { ReportService, CampaignService, CreativeService, SiteService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';

@Component( {
    templateUrl: 'daily-report.component.html'
})

export class DailyReportComponent extends DateBasedReportComponent {
    conditions: DailyReportConditions;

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

    constructor(
        private reportService: ReportService,
        private googleChartsService: GoogleChartsService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService );

        this.chartMajorAxis = dailyReportColumnName[dailyReportColumnName.date];
        this.chartSeriesName = dailyReportColumnName[dailyReportColumnName.conversions];
        this.comparisonChartSeriesName = dailyReportColumnName[dailyReportColumnName.conversions];
        this.chartSeriesNames = dailyReportChartSeriesNames;
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.dailyReport );
        this.initDateRangePickers( this.conditions.fromDate, this.conditions.toDate, this.conditions.compareFromDate, this.conditions.compareToDate );
        this.loadCampaigns();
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
                    this.comparisonChartSeriesName = dailyReportColumnName[dailyReportColumnName.conversions];
                } else {
                    this.comparisonReport = dailyReports.report;
                    this.comparisonChartSeriesName = dailyReportColumnName[dailyReportColumnName.clicks];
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
        this.tableOptions = this.googleChartsService.getTableOptions(
            this.report,
            dailyReportTableColumnNames,
            dailyReportColumnType.percentage,
            dailyReportColumnType.date,
            dailyReportColumnType.month );
    }

    drawComparisonChart() {
        let isColumnPercentageType: boolean = dailyReportColumnType.percentage.indexOf( dailyReportColumnName[this.chartSeriesName] ) >= 0;
        let isComparisonColumnPercentageType: boolean = dailyReportColumnType.percentage.indexOf( dailyReportColumnName[this.comparisonChartSeriesName] ) >= 0;
        this.chartOptions = this.googleChartsService.getComparisonChartOptions(
            this.report,
            this.conditions.fromDate,
            this.conditions.toDate,
            this.conditions.compareFromDate,
            this.conditions.compareToDate,
            this.momentService.longMonthFormat,
            this.comparisonReport,
            this.chartMajorAxis,
            this.chartSeriesName,
            this.comparisonChartSeriesName,
            isColumnPercentageType,
            isComparisonColumnPercentageType,
            this.isInDateRangeComparison )
    }
}