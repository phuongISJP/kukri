import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import {
    DailyCreativeReports,
    DailyCreativeReport,
    DailyCreativeReportConditions,
    Item
} from '../../../../shared/models';
import {
    customReportChartSeriesNames,
    reportColumnName,
    reportColumnType,
    dailyCreativeReportTableColumnNames,
    localStorageName,
    defaultPeriodForDailyReport,
    exportFileLocalizationNames
} from '../../../../shared/constants';
import {
    ReportService,
    CampaignService,
    CreativeService,
    SiteService,
    GoogleChartsService,
    DateRangePickerService,
    MomentService,
    LocalizationService,
    FileService,
    CountryService,
    PublisherAccountService
} from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';
import { TranslateService } from '@ngx-translate/core';

@Component( {
    templateUrl: 'daily-creative-report.component.html',
    styleUrls: ['./daily-creative-report.component.css']
})

export class DailyCreativeReportComponent extends DateBasedReportComponent {
    conditions: DailyCreativeReportConditions;

    // Goolge charts table
    report: DailyCreativeReport[];
    comparisonReport: DailyCreativeReport[];
    tableOptions: any;

    // Goolge charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    chartSeriesNames: string[];
    comparisonChartSeriesName: string;
    chartOptions: any;
    currentTablePageSize: number;
    dailyCreativeReportTableColumnNames = dailyCreativeReportTableColumnNames;
    exportFileLocalizationNames = exportFileLocalizationNames;

    constructor(
        private route: ActivatedRoute,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        private translate: TranslateService,
        protected googleChartsService: GoogleChartsService,
        protected reportService: ReportService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected countryService: CountryService,
        protected publisherAccountService: PublisherAccountService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService, countryService, publisherAccountService );

        this.chartMajorAxis = reportColumnName[reportColumnName.date];
        this.chartSeriesName = reportColumnName[reportColumnName.conversions];
        this.comparisonChartSeriesName = reportColumnName[reportColumnName.conversions];
        this.chartSeriesNames = customReportChartSeriesNames;
    }

    ngOnInit() {
        this.initConditions();
        this.loadCampaigns();
        this.loadZoneId();

        this.route.params.subscribe( params => {
            let campaignId: string = params['campaignId'];
            let campaignName: string = params['campaignName'];
            let creativeId: string = params['creativeId'];
            let creativeName: string = params['creativeName'];

            if ( campaignId && campaignName && creativeId && creativeName) {
                let selectedCampaign: Item = new Item(campaignName, campaignId);
                let selectedCreative: Item = new Item(creativeName, creativeId);

                this.loadConditions( localStorageName.creativeReport );
                this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
                this.loadCreatives(selectedCampaign);
                this.onCreativeChanged(selectedCreative);
                this.initConversionStatus();
                this.showReport();
            } else {
                this.loadConditions( localStorageName.dailyCreativeReport );
                this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
            }
        });
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( defaultPeriodForDailyReport );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new DailyCreativeReportConditions( fromDate, toDate );
        this.isSearchingConditionExpanded = !this.googleChartsService.isSmartPhoneWidth();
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
        this.isFindingReport = true;

        this.reportService.getDailyCreativeReport( this.siteService.getCurrentSiteId(), this.conditions, this.conditions.isDateRangeComparison, this.zoneId ).subscribe(
            ( dailyCreativeReports: DailyCreativeReports ) => {
                this.report = dailyCreativeReports.report;
                this.saveConditions( localStorageName.dailyCreativeReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isFindingReport = false;
                    return;
                }
                this.comparisonReport = dailyCreativeReports.report;
                this.comparisonChartSeriesName = reportColumnName[reportColumnName.clicks];

                this.drawTable();
                this.drawComparisonChart();

                this.isFindingReport = false;
            },
            error => {
                this.isFailed = true;
                this.isFindingReport = false;
            }
        );
    }

    drawTable() {
        this.tableOptions = this.googleChartsService.getTableOptions( this.report, dailyCreativeReportTableColumnNames );
        this.currentTablePageSize = this.tableOptions.options.pageSize;
    }

    setTablePageSize(size: number): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    drawComparisonChart() {
        let isColumnPercentageType: boolean = reportColumnType.percentage.indexOf( this.chartSeriesName ) >= 0;
        let isComparisonColumnPercentageType: boolean = reportColumnType.percentage.indexOf( this.comparisonChartSeriesName ) >= 0;
        this.chartOptions = this.googleChartsService.getComparisonChartOptions(
            this.report,
            this.comparisonReport,
            this.conditions.fromDate,
            this.conditions.toDate,
            this.conditions.compareFromDate,
            this.conditions.compareToDate,
            this.momentService.mediumDateFormat,
            this.chartMajorAxis,
            this.chartSeriesName,
            this.comparisonChartSeriesName,
            isColumnPercentageType,
            isComparisonColumnPercentageType,
            this.isInDateRangeComparison )
    }

    onStatusChanged(selectedStatus: Item) {
        this.selectedConversionStatus = selectedStatus;
        this.conditions.selectedConversionStatus = selectedStatus.name;
    }
}