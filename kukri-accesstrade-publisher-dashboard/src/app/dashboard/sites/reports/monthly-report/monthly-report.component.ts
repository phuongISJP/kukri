import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { MonthlyReports, MonthlyReport, MonthlyReportConditions } from '../../../../shared/models';
import { googleChartsTable, monthlyReportColumnName, monthlyReportColumnType, monthlyReportTableColumnNames, monthlyReportChartSeriesNames, localStorageName, monthlyReportDefaultFromMonthsBefore } from '../../../../shared/constants';
import { ReportService, CampaignService, SiteService, CreativeService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../../shared/services';
import { MonthBasedReportComponent } from '../month-based-report.component';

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

    constructor(
        private reportService: ReportService,
        private googleChartsService: GoogleChartsService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService );

        this.chartMajorAxis = monthlyReportColumnName[monthlyReportColumnName.month];
        this.chartSeriesName = monthlyReportColumnName[monthlyReportColumnName.conversions];
        this.comparisonChartSeriesName = monthlyReportColumnName[monthlyReportColumnName.conversions];
        this.chartSeriesNames = monthlyReportChartSeriesNames;
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.monthlyReport );
        this.initMonthRangePickers( this.conditions.fromMonth, this.conditions.toMonth, this.conditions.compareFromMonth, this.conditions.compareToMonth );
        this.loadCampaigns();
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
                    this.comparisonChartSeriesName = monthlyReportColumnName[monthlyReportColumnName.conversions];
                } else {
                    this.comparisonReport = monthlyReports.report;
                    this.comparisonChartSeriesName = monthlyReportColumnName[monthlyReportColumnName.clicks];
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
        this.tableOptions = this.googleChartsService.getTableOptions( this.report, monthlyReportTableColumnNames, monthlyReportColumnType.percentage, monthlyReportColumnType.date, monthlyReportColumnType.month );
    }

    drawComparisonChart() {
        let isColumnPercentageType: boolean = monthlyReportColumnType.percentage.indexOf( monthlyReportColumnName[this.chartSeriesName] ) >= 0;
        let isComparisonColumnPercentageType: boolean = monthlyReportColumnType.percentage.indexOf( monthlyReportColumnName[this.comparisonChartSeriesName] ) >= 0;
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
}