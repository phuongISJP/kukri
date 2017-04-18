import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { MonthlyDeviceReport, MonthlyReportConditions } from '../../../../shared/models';
import { googleChartsTable, monthlyDeviceReportColumnName, monthlyDeviceReportColumnType, monthlyDeviceReportTableColumnNames, monthlyDeviceReportChartSeriesNames, localStorageName, monthlyReportDefaultFromMonthsBefore } from '../../../../shared/constants';
import { ReportService, CampaignService, SiteService, CreativeService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../../shared/services';
import { MonthBasedReportComponent } from '../month-based-report.component';

@Component( {
    templateUrl: 'monthly-device-report.component.html'
})

export class MonthlyDeviceReportComponent extends MonthBasedReportComponent {
    conditions: MonthlyReportConditions;

    // Goolge charts table
    report: MonthlyDeviceReport[];
    tableOptions: any;

    // Goolge charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    comparisonChartSeriesName: string;
    chartSeriesNames: string[];
    chartOptions: any;
    comparisonChartOptions: any;

    constructor(
        private reportService: ReportService,
        private googleChartsService: GoogleChartsService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService );

        this.chartMajorAxis = monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.month];
        this.chartSeriesName = monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.impressions];
        this.comparisonChartSeriesName = monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.clicks];
        this.chartSeriesNames = monthlyDeviceReportChartSeriesNames;
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.monthlyDeviceReport );
        this.initMonthRangePickers( this.conditions.fromMonth, this.conditions.toMonth, this.conditions.compareFromMonth, this.conditions.compareToMonth );
        this.loadCampaigns();
    }

    initConditions() {
        let fromDate: string = this.momentService.getMonthMonthsBefore( monthlyReportDefaultFromMonthsBefore );
        let toDate: string = this.momentService.getMonthToday();
        this.conditions = new MonthlyReportConditions( fromDate, toDate );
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

        this.reportService.getMonthlyDeviceReport( this.siteService.getCurrentSiteId(), this.conditions ).subscribe(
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
        this.tableOptions = this.googleChartsService.getMonthlyDeviceTableOptions( this.report );
    }

    drawPieChart() {
        this.chartOptions = this.googleChartsService.getMonthlyDevicePieChartOptions( this.report, this.chartMajorAxis, this.chartSeriesName );
    }

    drawComparisonPieChart() {
        this.comparisonChartOptions = this.googleChartsService.getMonthlyDevicePieChartOptions( this.report, this.chartMajorAxis, this.comparisonChartSeriesName );
    }
}