import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { DailyDeviceReport, DailyDeviceReportConditions } from '../../../../shared/models';
import {
    googleChartsTable,
    reportColumnName,
    dailyDeviceReportTableColumnNames,
    dailyDeviceReportChartSeriesNames,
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
    SiteService,
    CreativeService,
    GoogleChartsService,
    DateRangePickerService,
    MomentService,
    FileService,
    LocalizationService,
} from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';
import { TranslateService, LangChangeEvent } from 'ng2-translate';

@Component( {
    templateUrl: 'daily-device-report.component.html'
})

export class DailyDeviceReportComponent extends DateBasedReportComponent {
    conditions: DailyDeviceReportConditions;

    // Goolge charts table
    report: DailyDeviceReport[];
    tableOptions: any;

    // Goolge charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    chartSeriesNames: string[];
    chartOptions: any;
    currentTablePageSize: number;
    tablePageSizes = tablePageSizes;

    constructor(
        private reportService: ReportService,
        private googleChartsService: GoogleChartsService,
        private route: ActivatedRoute,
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
        this.chartSeriesName = reportColumnName[reportColumnName.clicks];
        this.chartSeriesNames = dailyDeviceReportChartSeriesNames;
    }

    ngOnInit() {
        this.initConditions();
        this.loadCampaigns();
        this.updateReportTableAndChartOnLanguageChange();

        this.route.params.subscribe( params => {
            let month: string = params['month'];

            if ( month ) {
                this.loadConditions( localStorageName.monthlyDeviceReport );
                this.conditions.fromDate = this.momentService.getStartDateOfMonth( month );
                this.conditions.toDate = this.momentService.getEndDateOfMonthByGivenDate( this.conditions.fromDate );
                this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
                this.showReport();
            } else {
                this.loadConditions( localStorageName.dailyDeviceReport );
                this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
            }
        });
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( dailyReportDefaultFromDateDaysBeforeToday );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new DailyDeviceReportConditions( fromDate, toDate );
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
        this.currentTablePageSize = this.tableOptions.options.pageSize;
    }

    drawLineChart() {
        this.chartOptions = this.googleChartsService.getDailyDeviceLineChartOptions( this.report, this.chartMajorAxis, this.chartSeriesName );
    }

    setTablePageSize(size: number): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    exportTableToCSV(): void {
        let flattenedData: { [index: number]: Object } = this.reportService.flattenPropertyOfReport(this.report, "report");
        let dataForExport: string[][] = this.addHeadersToExportData(flattenedData, dailyDeviceReportTableColumnNames.slice());
        this.reportService.roundNumericReportData(dataForExport, fractionalDigitCountInExportedReport);
        let localizationParameters: {[key:string] : string } = {};
        localizationParameters [periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
        localizationParameters [periodExportLocalizationNames.periodTo] = this.conditions.toDate;

        this.localizationService.localizeWithParameters(exportFileLocalizationNames.dailyDeviceReport, localizationParameters).subscribe(
            fileName => {
                this.fileService.downloadCSVFile(dataForExport, fileName);
            });
    }
    
    addHeadersToExportData(flattenedData: { [index: number]: Object }, exportHeader: string[]): string[][] {
        let exportData: string[][] = [];
        let exportDataIndex: number = 1;
        let localizedExportHeader: string[] = this.localizeExportHeader(exportHeader.slice());
        exportData.push(localizedExportHeader); 
        for(let flattenedDataIndex in flattenedData) {
          exportData[exportDataIndex] = [];
          for(let headerKey of exportHeader) {
            exportData[exportDataIndex][headerKey] = flattenedData[flattenedDataIndex][headerKey] != null ? flattenedData[flattenedDataIndex][headerKey] : "--"; 
          }
          exportDataIndex++;
        }
        return exportData;
    }
    
    localizeExportHeader(exportHeader: string[]): string[] {
        for (let index in exportHeader) {
            exportHeader[index] = this.localizationService.localize(exportHeader[index]);
        }
        return exportHeader;
    }

    updateReportTableAndChartOnLanguageChange(){
        this.translate.onLangChange.subscribe((params: LangChangeEvent) => {
            if(this.tableOptions){
                this.drawTable();
                this.drawLineChart();
            }
        });
    }

}