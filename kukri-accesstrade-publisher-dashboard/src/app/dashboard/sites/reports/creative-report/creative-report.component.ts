import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CreativeReport, Campaign, ItemGroup, DailyReportConditions } from '../../../../shared/models';
import { creativeReportColumnName, creativeReportColumnType, creativeReportChartSeriesNames, creativeReportTableColumnNames, localStorageName, dailyReportDefaultFromDateDaysBeforeToday } from '../../../../shared/constants';
import { ReportService, CampaignService, CreativeService, SiteService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';

@Component( {
    templateUrl: 'creative-report.component.html'
})

export class CreativeReportComponent extends DateBasedReportComponent {
    conditions: DailyReportConditions;
    report: CreativeReport[];

    constructor(
        private reportService: ReportService,
        googleChartsService: GoogleChartsService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService ) {
        super( dateRangePickerService, momentService, creativeService, siteService, campaignService, googleChartsService );

        this.reportColumnNameEnum = creativeReportColumnName;
        this.chartMajorAxis = this.reportColumnNameEnum[creativeReportColumnName.creativeName];
        this.chartSeriesName = this.reportColumnNameEnum[creativeReportColumnName.impressions];
        this.percentageTypeReportColumns = creativeReportColumnType.percentage;
        this.dateTypeReportColumns = creativeReportColumnType.date;
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.creativeReport );
        this.initDateRangePickers( this.conditions.fromDate, this.conditions.toDate, this.conditions.compareFromDate, this.conditions.compareToDate );
        this.loadCampaigns();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( dailyReportDefaultFromDateDaysBeforeToday );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new DailyReportConditions( fromDate, toDate );
    }
    
    onChartSeriesChanged( selectedChartSeriesName: string ) {
        this.chartSeriesName = selectedChartSeriesName;
        this.drawBarChart();
    }

    showReport() {
        this.isLoading = true;

        this.reportService.getCreativeReport( this.siteService.getCurrentSiteId(), this.conditions, this.conditions.isDateRangeComparison ).subscribe(
            ( creativeReports: CreativeReport[] ) => {
                this.report = creativeReports;
                this.saveConditions( localStorageName.creativeReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isLoading = false;
                    return;
                }

                this.chartSeriesName = creativeReportColumnName[creativeReportColumnName.impressions];
                this.chartSeriesNames = creativeReportChartSeriesNames;
                this.tableColumnNames = creativeReportTableColumnNames;

                this.drawTable();
                this.drawBarChart();

                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}