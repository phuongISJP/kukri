import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { MonthlyReports, MonthlyReport, MonthlyReportConditions, Campaign, ItemGroup } from '../../../../shared/models';
import { monthlyReportColumnName, monthlyReportColumnType, localStorageName, monthlyReportDefaultFromMonthsBefore } from '../../../../shared/constants';
import { ReportService, CampaignService, SiteService, CreativeService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../../shared/services';
import { MonthBasedReportComponent } from '../month-based-report.component';

@Component( {
    templateUrl: 'monthly-report.component.html'
})

export class MonthlyReportComponent extends MonthBasedReportComponent {
    conditions: MonthlyReportConditions;
    report: MonthlyReport[];
    comparisonReport: MonthlyReport[];

    constructor(
        private reportService: ReportService,
        googleChartsService: GoogleChartsService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService ) {
        super( dateRangePickerService, momentService, creativeService, siteService, campaignService, googleChartsService );

        this.reportColumnNameEnum = monthlyReportColumnName;
        this.chartMajorAxis = this.reportColumnNameEnum[monthlyReportColumnName.month];
        this.chartSeriesName = this.reportColumnNameEnum[monthlyReportColumnName.conversions];
        this.comparisonChartSeriesName = this.reportColumnNameEnum[monthlyReportColumnName.conversions];
        this.percentageTypeReportColumns = monthlyReportColumnType.percentage;
        this.monthTypeReportColumns = monthlyReportColumnType.date;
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
                this.chartSeriesName = monthlyReportColumnName[monthlyReportColumnName.conversions];
                this.chartSeriesNames = Object.getOwnPropertyNames( this.report[0] );
                this.chartSeriesNames.splice( monthlyReportColumnName.month, 1 );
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