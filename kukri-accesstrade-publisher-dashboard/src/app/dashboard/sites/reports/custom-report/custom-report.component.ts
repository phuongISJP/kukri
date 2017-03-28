import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CustomReports, CustomReport, Campaign, ItemGroup, CustomReportConditions } from '../../../../shared/models';
import { customReportColumnName, customReportColumnType, localStorageName, dailyReportDefaultFromDateDaysBeforeToday } from '../../../../shared/constants';
import { ReportService, CampaignService, CreativeService, SiteService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';

@Component( {
    templateUrl: 'custom-report.component.html'
})

export class CustomReportComponent extends DateBasedReportComponent {
    conditions: CustomReportConditions;
    report: CustomReport[];
    comparisonReport: CustomReport[];

    constructor(
        private reportService: ReportService,
        private campaignService: CampaignService,
        googleChartsService: GoogleChartsService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        creativeService: CreativeService,
        siteService: SiteService ) {
        super( googleChartsService, dateRangePickerService, momentService, creativeService, siteService );

        this.reportColumnNameEnum = customReportColumnName;
        this.chartMajorAxis = this.reportColumnNameEnum[customReportColumnName.date];
        this.chartSeriesName = this.reportColumnNameEnum[customReportColumnName.conversions];
        this.comparisonChartSeriesName = this.reportColumnNameEnum[customReportColumnName.conversions];
        this.percentageTypeReportColumns = customReportColumnType.percentage;
        this.dateTypeReportColumns = customReportColumnType.date;
    }

    ngOnInit() {
        this.isLoading = true;

        this.initConditions();
        this.loadConditions( localStorageName.customReport );
        this.initDateRangePickers( this.conditions.fromDate, this.conditions.toDate );

        this.campaignService.listAffiliatedCampaigns( this.siteService.getCurrentSiteId() )
            .flatMap(( campaigns: Campaign[] ) => {
                for ( let i = 0; i < campaigns.length; i++ ) {
                    this.campaignsForSelector.push( new ItemGroup( campaigns[i].name, campaigns[i].id ) );
                }

                let selectedCampaignId: number = Number( this.conditions.selectedCampaignId );
                if ( selectedCampaignId > 0 ) {
                    return this.creativeService.listCreativeSummaries( this.siteService.getCurrentSiteId(), selectedCampaignId );
                } else {
                    return Observable.of( undefined );
                }
            })
            .subscribe(( creatives: ItemGroup[] ) => {
                this.creativesForSelector = creatives;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( dailyReportDefaultFromDateDaysBeforeToday );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new CustomReportConditions( fromDate, toDate );
    }

    showReport() {
        this.isLoading = true;

        this.reportService.getCustomReport( this.siteService.getCurrentSiteId(), this.conditions, this.conditions.isDateRangeComparison ).subscribe(
            ( customReports: CustomReports ) => {
                this.report = customReports.report;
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
                this.chartSeriesName = customReportColumnName[customReportColumnName.conversions];
                this.chartSeriesNames = Object.getOwnPropertyNames( this.report[0] );
                this.chartSeriesNames.splice( customReportColumnName.date, 1 );
                this.tableColumnNames = Object.getOwnPropertyNames( this.report[0] );

                this.drawTable();
                this.drawChart();

                this.saveConditions( localStorageName.customReport );
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}