import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CustomReports, CustomReport, Campaign, ItemGroup, CustomReportConditions } from '../../../../shared/models';
import { customReportChartSeriesNames, customReportColumnName, customReportColumnType, customReportTableColumnNames, localStorageName, dailyReportDefaultFromDateDaysBeforeToday } from '../../../../shared/constants';
import { ReportService, CampaignService, CreativeService, SiteService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';

@Component( {
    templateUrl: 'custom-report.component.html'
})

export class CustomReportComponent extends DateBasedReportComponent {
    conditions: CustomReportConditions;

    // Goolge charts table
    report: CustomReport[];
    comparisonReport: CustomReport[];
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

        this.chartMajorAxis = customReportColumnName[customReportColumnName.date];
        this.chartSeriesName = customReportColumnName[customReportColumnName.conversions];
        this.comparisonChartSeriesName = customReportColumnName[customReportColumnName.conversions];
        this.chartSeriesNames = customReportChartSeriesNames;
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.customReport );
        this.initDateRangePickers( this.conditions.fromDate, this.conditions.toDate, this.conditions.compareFromDate, this.conditions.compareToDate );
        this.loadCampaigns();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( dailyReportDefaultFromDateDaysBeforeToday );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new CustomReportConditions( fromDate, toDate );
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

        this.reportService.getCustomReport( this.siteService.getCurrentSiteId(), this.conditions, this.conditions.isDateRangeComparison ).subscribe(
            ( customReports: CustomReports ) => {
                this.report = customReports.report;
                this.saveConditions( localStorageName.customReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isLoading = false;
                    return;
                }

                this.isInDateRangeComparison = this.conditions.isDateRangeComparison;
                if ( this.isInDateRangeComparison ) {
                    this.comparisonReport = customReports.comparisonReport;
                    this.comparisonChartSeriesName = customReportColumnName[customReportColumnName.conversions];
                } else {
                    this.comparisonReport = customReports.report;
                    this.comparisonChartSeriesName = customReportColumnName[customReportColumnName.clicks];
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
            customReportTableColumnNames,
            customReportColumnType.percentage,
            customReportColumnType.date,
            customReportColumnType.month );
    }

    drawComparisonChart() {
        let isColumnPercentageType: boolean = customReportColumnType.percentage.indexOf( customReportColumnName[this.chartSeriesName] ) >= 0;
        let isComparisonColumnPercentageType: boolean = customReportColumnType.percentage.indexOf( customReportColumnName[this.comparisonChartSeriesName] ) >= 0;
        this.chartOptions = this.googleChartsService.getComparisonChartOptions(
            this.report,
            this.comparisonReport,
            this.conditions.fromDate,
            this.conditions.toDate,
            this.conditions.compareFromDate,
            this.conditions.compareToDate,
            this.momentService.longMonthFormat,
            this.chartMajorAxis,
            this.chartSeriesName,
            this.comparisonChartSeriesName,
            isColumnPercentageType,
            isComparisonColumnPercentageType,
            this.isInDateRangeComparison )
    }
}