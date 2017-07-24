import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CustomReports, CustomReport, CustomReportConditions } from '../../../../shared/models';
import {
    customReportChartSeriesNames,
    reportColumnName,
    reportColumnType,
    customReportTableColumnNames,
    localStorageName,
    dailyReportDefaultFromDateDaysBeforeToday,
    tablePageSizes,
    exportFileLocalizationNames,
    periodExportLocalizationNames,
    fractionalDigitCountInExportedReport
} from '../../../../shared/constants';
import {
    ReportService,
    CampaignService,
    CreativeService,
    SiteService,
    GoogleChartsService,
    DateRangePickerService,
    MomentService,
    FileService,
    LocalizationService
} from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';
import { TranslateService, LangChangeEvent } from 'ng2-translate';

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
    currentTablePageSize: number;
    tablePageSizes = tablePageSizes;

    constructor(
        private reportService: ReportService,
        private googleChartsService: GoogleChartsService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        private translate: TranslateService,
        private fileService: FileService,
        private localizationService: LocalizationService) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService );

        this.chartMajorAxis = reportColumnName[reportColumnName.date];
        this.chartSeriesName = reportColumnName[reportColumnName.conversions];
        this.comparisonChartSeriesName = reportColumnName[reportColumnName.conversions];
        this.chartSeriesNames = customReportChartSeriesNames;
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.customReport );
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.initComparisonDateRangePicker( this.conditions.compareFromDate, this.conditions.compareToDate );
        this.loadCampaigns();
        this.updateReportTableAndChartOnLanguageChange();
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
                    this.comparisonChartSeriesName = reportColumnName[reportColumnName.conversions];
                } else {
                    this.comparisonReport = customReports.report;
                    this.comparisonChartSeriesName = reportColumnName[reportColumnName.clicks];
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
        this.tableOptions = this.googleChartsService.getTableOptions( this.report, customReportTableColumnNames );
        this.currentTablePageSize = this.tableOptions.options.pageSize;
    }

    setTablePageSize(size: number): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    exportTableToCSV(): void {
        let dataTableHeader: string[]  = customReportTableColumnNames.slice();
        let dataForExport: string[][] = this.googleChartsService.jsonArrayToDataTable(this.report, customReportTableColumnNames);
        this.reportService.roundNumericReportData(dataForExport, fractionalDigitCountInExportedReport);
        this.localizationService.localizeMultiple(dataTableHeader);
        dataForExport.unshift(dataTableHeader);

        let localizationParameters: {[key:string] : string } = {};
        localizationParameters [periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
        localizationParameters [periodExportLocalizationNames.periodTo] = this.conditions.toDate;

        this.localizationService.localizeWithParameters(exportFileLocalizationNames.customReport, localizationParameters).subscribe(
            fileName => {
                this.fileService.downloadCSVFile(dataForExport, fileName);
            });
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

    updateReportTableAndChartOnLanguageChange(){
        this.translate.onLangChange.subscribe((params: LangChangeEvent) => {
            if(this.tableOptions){
                this.drawTable();
                this.drawComparisonChart();
            }
        });
    }

}