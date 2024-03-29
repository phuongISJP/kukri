import { Component } from '@angular/core';
import { DateBasedReportComponent } from '../date-based-report.component';
import {
    CampaignService,
    CountryService,
    CreativeService,
    DateRangePickerService,
    defaultPeriodForDailyReport,
    exportFileLocalizationNames,
    FileService,
    googleChartsBarChart,
    GoogleChartsService,
    GoogleTableOptions,
    Item,
    LocalizationService,
    localStorageName,
    MomentService,
    periodBase,
    periodToDateForSubIdReport,
    PublisherAccountService,
    reportColumnName,
    reportColumnType,
    ReportService,
    SiteService
} from 'src/app/shared';
import { TranslateService } from '@ngx-translate/core';
import { maxDaysReport, periodTo, subIdReportChartSeriesNames, subIdReportTableColumnNames, subIdTypes } from 'src/app/shared/constants/reports/sub-id-report';
import { SubIdReportConditions } from 'src/app/shared/models/reports/sub-report/sub-id-report-conditions.model';
import { SubIdReport } from 'src/app/shared/models/reports/sub-report/sub-id-report.model';
import { ItemGroup, fractionalDigitCountInExportedReport, periodExportLocalizationNames } from "src/app";

@Component( {
    selector: 'app-sub-report',
    templateUrl: './sub-id-report.component.html',
    styleUrls: ['./sub-id-report.component.css']
})
export class SubIdReportComponent extends DateBasedReportComponent {
    periodBase = periodBase;
    subIdSelector: ItemGroup[] = subIdTypes;

    conditions: SubIdReportConditions;
    defaultSubIdType = new Item( 'UTM_SOURCE' );
    // Google charts table
    report: SubIdReport[];
    tableOptions: GoogleTableOptions;

    // Google charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    chartSeriesNames: string[];
    chartOptions: any;
    barNumberOption: any = googleChartsBarChart.barNumberOption;
    isFullChartShown: boolean = false;
    currentTablePageSize: number;
    exportFileLocalizationNames = exportFileLocalizationNames;
    subIdReportTableColumnNames: string[] = [];
    subIdReportTableColumnNamesDispayed: string[] = [];
    numberOfCharsToBeDisplayed: number = 17;
    maxCharsCanBeDisplayed: number = 20;

    constructor( dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        siteService: SiteService,
        campaignService: CampaignService,
        creativeService: CreativeService,
        private translate: TranslateService,
        protected googleChartsService: GoogleChartsService,
        protected reportService: ReportService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected countryService: CountryService,
        protected publisherAccountService: PublisherAccountService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService, countryService, publisherAccountService );
        this.chartMajorAxis = reportColumnName[reportColumnName.subIdDisplayedName];
        this.chartSeriesName = reportColumnName[reportColumnName.conversions];
        this.selectedSubIdType = this.defaultSubIdType;
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.subIdReport );
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.loadCampaigns();
        this.updateReportTableAndChartOnLanguageChange();
        this.loadZoneId();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( defaultPeriodForDailyReport );
        let toDate: string = this.momentService.getDateDaysBefore(periodToDateForSubIdReport);
        this.conditions = new SubIdReportConditions( fromDate, toDate );
        this.isSearchingConditionExpanded = !this.googleChartsService.isSmartPhoneWidth();
    }
    updateReportTableAndChartOnLanguageChange() {
        this.translate.onLangChange.subscribe(() => {
            if ( this.tableOptions ) {
                this.drawTable();
                this.drawBarChart();
            }
        });
    }

    drawTable() {
        this.tableOptions = this.googleChartsService.getSubIdTableOptions( this.report, this.subIdReportTableColumnNames, this.subIdReportTableColumnNamesDispayed );
        this.currentTablePageSize = this.tableOptions.options.pageSize;
    }

    drawBarChart() {
        let isColumnPercentageType: boolean = reportColumnType.percentage.indexOf( this.chartSeriesName ) >= 0;

        let maxBarNumber = Math.min( googleChartsBarChart.defaultBarNumber, this.report.length );
        if ( this.isFullChartShown ) {
            maxBarNumber = this.report.length;
        }
        this.report.forEach( item => {
            item.subIdDisplayedName = item.subId.length > this.maxCharsCanBeDisplayed ?
            item.subId.substring( 0, this.numberOfCharsToBeDisplayed ) + '...' : item.subId;
        });
        this.chartOptions = this.googleChartsService.getBarChartOptions( this.report, this.chartMajorAxis, this.chartSeriesName, isColumnPercentageType, maxBarNumber );
    }

    showReport() {
        this.isFindingReport = true;
        this.conditions.selectedSubIdType = this.selectedSubIdType.name;
        this.subIdReportTableColumnNames = [reportColumnName[reportColumnName.subId]].concat( subIdReportTableColumnNames );
        this.subIdReportTableColumnNamesDispayed = [this.conditions.selectedSubIdType].concat( subIdReportTableColumnNames );
        this.chartSeriesNames = subIdReportChartSeriesNames;
        this.reportService.getSubIdReport( this.siteService.getCurrentSiteId(), this.conditions, this.zoneId ).subscribe(
            ( subIdReports: SubIdReport[] ) => {
                this.report = subIdReports;
                this.saveConditions( localStorageName.subIdReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isFindingReport = false;
                    return;
                }
                this.drawTable();
                this.drawBarChart();
                this.isFindingReport = false;
            },
            error => {
                this.isFailed = true;
                this.isFindingReport = false;
            }
        );
    }

    onChartSeriesChanged( selectedChartSeriesName: string ) {
        this.chartSeriesName = selectedChartSeriesName;
        this.drawBarChart();
    }
    showFullChart() {
        this.isFullChartShown = true;
        this.drawBarChart();
    }

    showTopChart() {
        this.isFullChartShown = false;
        this.drawBarChart();
    }
    setTablePageSize( size: number ): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    onSubIdTypeChanged( selectedSubIdType: Item ) {
        this.selectedSubIdType = selectedSubIdType;

        if ( selectedSubIdType != null ) {
            this.conditions.selectedSubIdType = selectedSubIdType.name;
        } else {
            this.conditions.selectedSubIdType = this.defaultSubIdType.name;
        }
    }

    exportSubIdTableToCSV(report: any[], reportHeader: string[], periodFrom: string, periodTo: string, exportFileName: string): void {
        this.showLoadingBtn = true;
        const reportHeaderClone: string[] = reportHeader.slice();
        let reportToExport: string[][] = [];

        reportToExport = this.googleChartsService.jsonArrayToDataTable(report, this.subIdReportTableColumnNames.slice());
        this.localizationService.localizeMultiple(reportHeaderClone);
        reportToExport.unshift(reportHeaderClone);
        this.reportService.roundNumericReportData(reportToExport, fractionalDigitCountInExportedReport);

        let localizationParameters: { [key: string]: string } = {};
        localizationParameters[periodExportLocalizationNames.periodFrom] = periodFrom;
        localizationParameters[periodExportLocalizationNames.periodTo] = periodTo;
        this.localizationService.localizeWithParameters(exportFileName, localizationParameters).subscribe(
            fileName => {
                this.fileService.downloadCSVFile(reportToExport, fileName);
                setTimeout(() => {
                    this.showLoadingBtn = false;
                }, 1000);
            });
    }

    initDateRangePicker( fromDate: string, toDate: string ) {
        this.dateRangePicker = this.dateRangePickerService.generateDateRangePickerOptions( fromDate, toDate, periodTo, maxDaysReport );
    }
}
