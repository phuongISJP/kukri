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
    exportFileLocalizationNames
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
    ObjectOperationsService
} from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';
import { TranslateService } from 'ng2-translate';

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
        private localizationService: LocalizationService,
        private objectOperationService: ObjectOperationsService) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService );

        this.chartMajorAxis = reportColumnName[reportColumnName.date];
        this.chartSeriesName = reportColumnName[reportColumnName.clicks];
        this.chartSeriesNames = dailyDeviceReportChartSeriesNames;
    }

    ngOnInit() {
        this.initConditions();
        this.loadCampaigns();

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
        let dataReportCopy: Object = this.objectOperationService.clone(this.report);
        console.log(dataReportCopy);
        let flattenData: Object = this.reportService.flattenObjectBaseOnColumnName(dataReportCopy, "report");
        let dataForExport: any[][] = this.reportService.reArrangeDataHeaderArray(flattenData, dailyDeviceReportTableColumnNames.slice() );
        let localizationParameters: {[key:string] : string } = {};
        localizationParameters [periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
        localizationParameters [periodExportLocalizationNames.periodTo] = this.conditions.toDate;

        this.localizationService.localizeWithParameters(exportFileLocalizationNames.dailyDeviceReport, localizationParameters).subscribe(
            fileName => {
                this.fileService.downloadCSVFile(dataForExport, fileName);
            });
    }

}