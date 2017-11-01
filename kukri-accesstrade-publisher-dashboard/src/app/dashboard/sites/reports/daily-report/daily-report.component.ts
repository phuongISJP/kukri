import { Component } from '@angular/core';
import {
    DailyReports,
    DailyReport,
    DailyReportConditions,
    GoogleTableOptions,
    BaseReport
} from '../../../../shared/models';
import {
    dailyReportChartSeriesNames,
    reportColumnName,
    reportColumnType,
    dailyReportTableColumnNames,
    localStorageName,
    dailyReportDefaultFromDateDaysBeforeToday,
    exportFileLocalizationNames,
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
    FileService
} from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';
import { TranslateService } from 'ng2-translate';

@Component( {
templateUrl: 'daily-report.component.html'
} )
export class DailyReportComponent extends DateBasedReportComponent {
    readonly  theFirstColumnKeyName: string = 'date';
    conditions: DailyReportConditions;
    dailyReportTableColumnNames = dailyReportTableColumnNames;
    exportFileLocalizationNames = exportFileLocalizationNames;
    // Goolge charts table
    report: DailyReport[];
    bothReportAndComparedReport: DailyReport[];
    changeAmount: BaseReport[] = [];
    changeRate: BaseReport[] = [];
    reportForDownloading: DailyReport[];
    comparisonReport: DailyReport[];
    tableOptions: GoogleTableOptions;

    // Goolge charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    chartSeriesNames: string[];
    comparisonChartSeriesName: string;
    chartOptions: GoogleTableOptions;
    currentTablePageSize: number;
    constructor( creativeService: CreativeService,
                 siteService: SiteService,
                 campaignService: CampaignService,
                 dateRangePickerService: DateRangePickerService,
                 momentService: MomentService,
                 private translateService: TranslateService,
                 protected googleChartsService: GoogleChartsService,
                 protected reportService: ReportService,
                 protected localizationService: LocalizationService,
                 protected fileService: FileService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService );

        this.chartMajorAxis = reportColumnName[reportColumnName.date];
        this.chartSeriesName = reportColumnName[reportColumnName.conversions];
        this.comparisonChartSeriesName = reportColumnName[reportColumnName.conversions];
        this.chartSeriesNames = dailyReportChartSeriesNames;


    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.dailyReport );
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.initComparisonDateRangePicker( this.conditions.compareFromDate, this.conditions.compareToDate );
        this.loadCampaigns();
        this.updateReportTableAndChartOnLanguageChange();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( dailyReportDefaultFromDateDaysBeforeToday );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new DailyReportConditions( fromDate, toDate );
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

        this.reportService.getDailyReport( this.siteService.getCurrentSiteId(), this.conditions, this.conditions.isDateRangeComparison ).subscribe(
            ( dailyReports: DailyReports ) => {
                console.log(dailyReports);
                this.report = dailyReports.report;
                this.saveConditions( localStorageName.dailyReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isLoading = false;
                    return;
                }

                this.isInDateRangeComparison = Object.keys( dailyReports.comparisonReport ).length > 0 ? this.conditions.isDateRangeComparison : false;
                if ( this.isInDateRangeComparison ) {
                    this.comparisonReport = dailyReports.comparisonReport;
                    this.changeAmount = dailyReports.changeAmount;
                    this.changeRate = dailyReports.changeRate;
                    this.comparisonChartSeriesName = reportColumnName[reportColumnName.conversions];
                    this.bothReportAndComparedReport = this.googleChartsService.createComparisonReportDataTable( this.report, this.comparisonReport, this.changeAmount, this.changeRate, this.theFirstColumnKeyName );
                    this.reportForDownloading = this.googleChartsService.stripMultiHtmlWrapper( this.bothReportAndComparedReport );
                } else {
                    this.reportForDownloading = this.comparisonReport = dailyReports.report;
                    this.comparisonChartSeriesName = reportColumnName[reportColumnName.clicks];
                }
                this.drawComparisonChart();
                this.drawTable();
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    drawTable() {
        if ( this.isInDateRangeComparison ) {
            this.tableOptions = this.googleChartsService.getTableOptions( this.bothReportAndComparedReport, dailyReportTableColumnNames, this.isInDateRangeComparison );
        } else {
            this.tableOptions = this.googleChartsService.getTableOptions( this.report, dailyReportTableColumnNames );
        }
        this.currentTablePageSize = this.tableOptions.options.pageSize;
    }

    setTablePageSize( size: number ): void {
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
            this.isInDateRangeComparison );
    }

    updateReportTableAndChartOnLanguageChange() {
        this.translateService.onLangChange.subscribe( () => {
            if ( this.tableOptions ) {
                this.bothReportAndComparedReport = this.googleChartsService.createComparisonReportDataTable( this.report, this.comparisonReport, this.changeAmount, this.changeRate, this.theFirstColumnKeyName );
                this.drawTable();
                this.drawComparisonChart();
            }
        } );
    }

}