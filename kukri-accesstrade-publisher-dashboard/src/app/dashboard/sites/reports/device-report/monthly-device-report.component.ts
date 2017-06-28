import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { MonthlyDeviceReport, MonthlyDeviceReportConditions } from '../../../../shared/models';
import { googleChartsTable, reportColumnName, monthlyDeviceReportTableColumnNames, monthlyDeviceReportChartSeriesNames, localStorageName, monthlyReportDefaultFromMonthsBefore, tableChartSizes } from '../../../../shared/constants';
import { ReportService, CampaignService, SiteService, CreativeService, GoogleChartsService, DateRangePickerService, MomentService, FileService } from '../../../../shared/services';
import { MonthBasedReportComponent } from '../month-based-report.component';
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'monthly-device-report.component.html'
})

export class MonthlyDeviceReportComponent extends MonthBasedReportComponent {
    conditions: MonthlyDeviceReportConditions;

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
    currentTablePageSize: number;
    tableChartSizes = tableChartSizes;

    constructor(
        private reportService: ReportService,
        private googleChartsService: GoogleChartsService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        private translate: TranslateService,
        private fileService: FileService) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService );

        this.chartMajorAxis = reportColumnName[reportColumnName.month];
        this.chartSeriesName = reportColumnName[reportColumnName.impressions];
        this.comparisonChartSeriesName = reportColumnName[reportColumnName.clicks];
        this.chartSeriesNames = monthlyDeviceReportChartSeriesNames;
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.monthlyDeviceReport );
        this.initMonthRangePicker( this.conditions.fromMonth, this.conditions.toMonth );
        this.loadCampaigns();
    }

    initConditions() {
        let fromDate: string = this.momentService.getMonthMonthsBefore( monthlyReportDefaultFromMonthsBefore );
        let toDate: string = this.momentService.getMonthToday();
        this.conditions = new MonthlyDeviceReportConditions( fromDate, toDate );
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
        this.currentTablePageSize = this.tableOptions.options.pageSize;
    }

    setChartPageSize(size: number): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    exportTableChartToCSV(): void {
        let fileName = "MonthlyDeviceReport" + this.conditions.fromMonth + "-" + this.conditions.toMonth + ".csv";
        this.fileService.exportToCSVFile(this.tableOptions.dataTable, fileName);
    }

    drawPieChart() {
        this.chartOptions = this.googleChartsService.getMonthlyDevicePieChartOptions( this.report, this.chartMajorAxis, this.chartSeriesName );
    }

    drawComparisonPieChart() {
        this.comparisonChartOptions = this.googleChartsService.getMonthlyDevicePieChartOptions( this.report, this.chartMajorAxis, this.comparisonChartSeriesName );
    }

}
