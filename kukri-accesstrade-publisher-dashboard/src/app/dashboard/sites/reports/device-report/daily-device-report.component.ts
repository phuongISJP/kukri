import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { DailyDeviceReport, DailyReportConditions } from '../../../../shared/models';
import { googleChartsTable, reportColumnName, dailyDeviceReportTableColumnNames, dailyDeviceReportChartSeriesNames, localStorageName, dailyReportDefaultFromDateDaysBeforeToday } from '../../../../shared/constants';
import { ReportService, CampaignService, SiteService, CreativeService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';

@Component( {
    templateUrl: 'daily-device-report.component.html'
})

export class DailyDeviceReportComponent extends DateBasedReportComponent {
    conditions: DailyReportConditions;

    // Goolge charts table
    report: DailyDeviceReport[];
    tableOptions: any;

    // Goolge charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    chartSeriesNames: string[];
    chartOptions: any;

    constructor(
        private reportService: ReportService,
        private googleChartsService: GoogleChartsService,
        private route: ActivatedRoute,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService );

        this.chartMajorAxis = reportColumnName[reportColumnName.date];
        this.chartSeriesName = reportColumnName[reportColumnName.clicks];
        this.chartSeriesNames = dailyDeviceReportChartSeriesNames;
    }

    ngOnInit() {
        this.initConditions();
        this.loadCampaigns();

        this.route.params.subscribe( params => {
            let month: string = params['month'];

            if ( month ) {
                this.conditions.fromDate = this.momentService.getStartDateOfMonth( month );
                this.conditions.toDate = this.momentService.getEndDateOfMonthByGivenDate( this.conditions.fromDate );
                this.initDateRangePickers( this.conditions.fromDate, this.conditions.toDate, this.conditions.compareFromDate, this.conditions.compareToDate );
                this.showReport();
            } else {
                this.loadConditions( localStorageName.dailyDeviceReport );
                this.initDateRangePickers( this.conditions.fromDate, this.conditions.toDate, this.conditions.compareFromDate, this.conditions.compareToDate );
            }
        });
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( dailyReportDefaultFromDateDaysBeforeToday );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new DailyReportConditions( fromDate, toDate );
    }

    onChartSeriesChanged( selectedChartSeriesName: string ) {
        this.chartSeriesName = selectedChartSeriesName;
        this.drawLineChart();
    }

    showReport() {
        this.isLoading = true;

        this.reportService.getDailyDeviceReport( this.siteService.getCurrentSiteId(), this.conditions ).subscribe(
            ( monthlyDeviceReports: DailyDeviceReport[] ) => {
                this.report = monthlyDeviceReports;
                this.saveConditions( localStorageName.dailyDeviceReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isLoading = false;
                    return;
                }

                this.drawTable();
                this.drawLineChart();

                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    drawTable() {
        this.tableOptions = this.googleChartsService.getDailyDeviceTableOptions( this.report );
    }

    drawLineChart() {
        this.chartOptions = this.googleChartsService.getDailyDeviceLineChartOptions( this.report, this.chartMajorAxis, this.chartSeriesName );
    }
}