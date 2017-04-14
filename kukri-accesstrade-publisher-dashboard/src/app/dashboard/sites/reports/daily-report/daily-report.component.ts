import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { DailyReports, DailyReport, Campaign, ItemGroup, DailyReportConditions } from '../../../../shared/models';
import { dailyReportColumnName, dailyReportColumnType, localStorageName, dailyReportDefaultFromDateDaysBeforeToday } from '../../../../shared/constants';
import { ReportService, CampaignService, CreativeService, SiteService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';

@Component( {
    templateUrl: 'daily-report.component.html'
})

export class DailyReportComponent extends DateBasedReportComponent {
    conditions: DailyReportConditions;
    report: DailyReport[];
    comparisonReport: DailyReport[];

    constructor(
        private reportService: ReportService,
        googleChartsService: GoogleChartsService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService) {
        super( dateRangePickerService, momentService, creativeService, siteService, campaignService, googleChartsService );

        this.reportColumnNameEnum = dailyReportColumnName;
        this.chartMajorAxis = this.reportColumnNameEnum[dailyReportColumnName.date];
        this.chartSeriesName = this.reportColumnNameEnum[dailyReportColumnName.conversions];
        this.comparisonChartSeriesName = this.reportColumnNameEnum[dailyReportColumnName.conversions];
        this.percentageTypeReportColumns = dailyReportColumnType.percentage;
        this.dateTypeReportColumns = dailyReportColumnType.date;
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
                this.chartSeriesName = dailyReportColumnName[dailyReportColumnName.conversions];
                this.chartSeriesNames = Object.getOwnPropertyNames( this.report[0] );
                this.chartSeriesNames.splice( dailyReportColumnName.date, 1 );
                this.tableColumnNames = Object.getOwnPropertyNames( this.report[0] );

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
}