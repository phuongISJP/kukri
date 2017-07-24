import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CreativeReport, CreativeReportConditions } from '../../../../shared/models';
import {
    googleChartsBarChartColumn,
    googleChartsBarChart,
    googleChartsTable,
    reportColumnType,
    reportColumnName,
    creativeReportChartSeriesNames,
    creativeReportTableColumnNames,
    localStorageName,
    dailyReportDefaultFromDateDaysBeforeToday,
    tablePageSizes,
    periodExportLocalizationNames,
    exportFileLocalizationNames,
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
    templateUrl: 'creative-report.component.html'
})

export class CreativeReportComponent extends DateBasedReportComponent {
    conditions: CreativeReportConditions;

    // Goolge charts table
    report: CreativeReport[];
    tableOptions: any;

    // Goolge charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    chartSeriesNames: string[];
    chartOptions: any;
    barNumberOption: any = googleChartsBarChart.barNumberOption;
    isFullChartShown: boolean = false;
    currentTablePageSize: number;
    tablePageSizes = tablePageSizes;

    constructor(
        private reportService: ReportService,
        private googleChartsService: GoogleChartsService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        private translate: TranslateService,
        private fileService: FileService,
        private localizationService: LocalizationService) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService );

        this.chartMajorAxis = reportColumnName[reportColumnName.creativeName];
        this.chartSeriesName = reportColumnName[reportColumnName.conversions];
        this.chartSeriesNames = creativeReportChartSeriesNames;
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.creativeReport );
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.loadCampaigns();
        this.updateReportTableAndChartOnLanguageChange();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( dailyReportDefaultFromDateDaysBeforeToday );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new CreativeReportConditions( fromDate, toDate );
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

    showReport() {
        this.isLoading = true;

        this.reportService.getCreativeReport( this.siteService.getCurrentSiteId(), this.conditions, this.conditions.isDateRangeComparison ).subscribe(
            ( creativeReports: CreativeReport[] ) => {
                this.report = creativeReports;
                this.setCreativeNamesForReport( this.report );
                this.saveConditions( localStorageName.creativeReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isLoading = false;
                    return;
                }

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

    drawTable() {
        this.tableOptions = this.googleChartsService.getCreativeTableOptions( this.report );
        this.currentTablePageSize = this.tableOptions.options.pageSize;
    }

    setTablePageSize(size: number): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    exportTableToCSV(): void {
        let dataTableHeader: string[]  = creativeReportTableColumnNames.slice();
        let dataArrayTableToExport: string[][] = this.googleChartsService.jsonArrayToDataTable(this.report, creativeReportTableColumnNames);
        this.reportService.roundNumericReportData(dataArrayTableToExport, fractionalDigitCountInExportedReport);
        this.localizationService.localizeMultiple(dataTableHeader);
        dataArrayTableToExport.unshift(dataTableHeader);

        let localizationParameters: {[key:string] : string } = {};
        localizationParameters [periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
        localizationParameters [periodExportLocalizationNames.periodTo] = this.conditions.toDate;

        this.localizationService.localizeWithParameters(exportFileLocalizationNames.creativeReport, localizationParameters).subscribe(
            fileName => {
                this.fileService.downloadCSVFile(dataArrayTableToExport, fileName);
            });
    }


    drawBarChart() {
        let isColumnPercentageType: boolean = reportColumnType.percentage.indexOf( this.chartSeriesName ) >= 0;

        let maxBarNumber = Math.min( googleChartsBarChart.defaultBarNumber, this.report.length );
        if ( this.isFullChartShown ) {
            maxBarNumber = this.report.length;
        }

        this.chartOptions = this.googleChartsService.getBarChartOptions( this.report, this.chartMajorAxis, this.chartSeriesName, isColumnPercentageType, maxBarNumber );
    }
    
    private setCreativeNamesForReport(creativeReports: CreativeReport[]) {
        if ( !creativeReports ) {
            return;
        }
        
        for ( let i = 0; i < creativeReports.length; i++ ) {
            if ( !creativeReports[i].creativeName || creativeReports[i].creativeName.length == 0 ) {
                creativeReports[i].creativeName = creativeReports[i].creativeId.toString();
            }
        }
    }

    updateReportTableAndChartOnLanguageChange(){
        this.translate.onLangChange.subscribe((params: LangChangeEvent) => {
            if(this.tableOptions){
                this.drawTable();
                this.drawBarChart();
            }
        });
    }

}