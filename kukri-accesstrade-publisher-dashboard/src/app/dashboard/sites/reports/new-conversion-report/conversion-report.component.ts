import {Component} from '@angular/core';
import {
    localStorageName,
    defaultPeriodForDailyReport,
    periodBase,
    conversionStatus,
    exportFileLocalizationNames,
    periodExportLocalizationNames,
    fixedExportHeaders,
    exportConversionHeaderKeys
} from '../../../../shared/constants';
import {
    ReportService,
    CreativeService,
    CampaignService,
    SiteService,
    DateRangePickerService,
    MomentService,
    LocalizationService,
    FileService
} from '../../../../shared/services';
import {
    ConversionReportConditions,
    ConversionReport,
    Item
} from '../../../../shared/models';
import {DateBasedReportComponent} from '../date-based-report.component';
import {TranslateService} from 'ng2-translate';
import { GoogleChartsService } from "../../../../shared/services/common/google-charts.service";

@Component({
    templateUrl: 'conversion-report.component.html'
})

export class NewConversionReportComponent extends DateBasedReportComponent {
    conversionReports: ConversionReport[];
    conditions: ConversionReportConditions;
    periodBase = periodBase;
    conversionStatus = conversionStatus;
    selectedConversionIndex: string = "";
    exportHeaders = fixedExportHeaders;
    currentPageSize: number = 10;
    currentPage: number = 1;
    currentPageData:ConversionReport[];
    totalItems: number = 0;
    firstText: string = 'First';
    lastText: string = 'Last';
    indexPrefix: string = 'indexPrefix';

    constructor(
            creativeService: CreativeService,
            siteService: SiteService,
            campaignService: CampaignService,
            dateRangePickerService: DateRangePickerService,
            momentService: MomentService,
            protected googleChartsService: GoogleChartsService,
            protected reportService: ReportService,
            protected localizationService: LocalizationService,
            protected fileService: FileService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService );
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.conversionReport );
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.loadCampaigns();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( defaultPeriodForDailyReport );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new ConversionReportConditions( fromDate, toDate );
    }

    showReport() {
        this.isLoading = true;
        this.isFailed = false;
        this.reportService.getNewConversionReport(this.siteService.getCurrentSiteId(), this.conditions).subscribe(
            (conversionReports: ConversionReport[]) => {
                localStorage.setItem(localStorageName.conversionReport, JSON.stringify(this.conditions));
                this.conversionReports = conversionReports;
                this.totalItems = this.conversionReports.length;
                this.setPage(1);
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    toggleConversion( targetConversionIndex: string ) {
        if (this.selectedConversionIndex != targetConversionIndex) {
            this.selectedConversionIndex = targetConversionIndex;
        } else {
            this.selectedConversionIndex = '';
        }
    }

    exportConversionReportDataToCSV() {
        this.addAllParametersNameToHeader(this.conversionReports);
        let dataWithFlattenedParameters: { [index: number]: Object } = this.flattenParametersOf(this.conversionReports);
        let flattenData: { [index: number]: Object } = this.reportService.flattenPropertyOfReport( dataWithFlattenedParameters, exportConversionHeaderKeys[exportConversionHeaderKeys.products] );
        let dataForExport: { [index: number]: Object } = this.addHeadersToExportData(flattenData, this.exportHeaders);

        let localizationParameters: { [key: string]: string } = {};
        localizationParameters [periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
        localizationParameters [periodExportLocalizationNames.periodTo] = this.conditions.toDate;

        this.localizationService.localizeWithParameters(exportFileLocalizationNames.conversionReport, localizationParameters).subscribe(
            fileName => {
                this.fileService.downloadCSVFile(dataForExport, fileName);
            });
    }


    flattenParametersOf(conversionReportWithFlattenedParameters: ConversionReport[]): { [index: number]: Object } {
        let flattenedParameters: { [index: number]: Object } = [];
        let currentIndex: number = 0;
        for (let conversionReportItem in conversionReportWithFlattenedParameters) {
            let flattenedConversionReportItem: Object = Object();
            for (let columnName in conversionReportWithFlattenedParameters[conversionReportItem]) {
                if (conversionReportWithFlattenedParameters[conversionReportItem][columnName] instanceof Object) {
                    for (let index in conversionReportWithFlattenedParameters[conversionReportItem][columnName]) {
                        if (conversionReportWithFlattenedParameters[conversionReportItem][columnName][index].name) {
                            flattenedConversionReportItem[conversionReportWithFlattenedParameters[conversionReportItem][columnName][index].name] = conversionReportWithFlattenedParameters[conversionReportItem][columnName][index].value ? conversionReportWithFlattenedParameters[conversionReportItem][columnName][index].value: "-empty-parameter-";
                        } else {
                            flattenedConversionReportItem[columnName] = conversionReportWithFlattenedParameters[conversionReportItem][columnName];
                        }
                    }
                } else {
                    flattenedConversionReportItem[columnName] = conversionReportWithFlattenedParameters[conversionReportItem][columnName];
                }
            }
            flattenedParameters[currentIndex++] = flattenedConversionReportItem;
        }
        return flattenedParameters;
    }

    addHeadersToExportData(flattenedData: { [index: number]: Object }, exportHeader: { [key: string]: string }): { [index: number]: Object } {
        let exportData: { [index: number]: Object } = [];
        let exportDataIndex: number = 1;
        exportData[0] = this.localizeExportHeader(exportHeader);

        for (let flattenedDataIndex in flattenedData) {
            exportData[exportDataIndex] = [];
            for (let headerIndex in exportHeader) {
                exportData[exportDataIndex][headerIndex] = flattenedData[flattenedDataIndex][headerIndex] != null ? flattenedData[flattenedDataIndex][headerIndex] : " -- ";
            }
            exportDataIndex++;
        }
        return exportData;
    }

    localizeExportHeader(exportHeader: { [key: string]: string }): { [key: string]: string } {
        let translatedHeader: { [key: string]: string } = {};
        for (let index in exportHeader) {
            translatedHeader[index] = this.localizationService.localize(exportHeader[index]);
        }
        return translatedHeader;
    }

    addAllParametersNameToHeader(conversionReport: ConversionReport[]): void {
        for (let index in conversionReport) {
            for (let parameterIndex in conversionReport[index]["parameters"]) {
              let parameterItem: Item = conversionReport[index]["parameters"][parameterIndex];
              let isParameterNameNotInExportHeadersYet: boolean = true;
                for (let currentHeaderName in this.exportHeaders) {
                    if (this.exportHeaders[currentHeaderName] == parameterItem.name) {
                        isParameterNameNotInExportHeadersYet = false;
                        break;
                    }
                }
                if(isParameterNameNotInExportHeadersYet){
                    this.exportHeaders[parameterItem.name] = parameterItem.name;
                } 
            }
        }
    }

    changePendingStatusToAll() {
        if ( this.conditions.selectedConversionStatus == this.conversionStatus.pending ) {
            this.conditions.selectedConversionStatus = this.conversionStatus.all;
        }
    }

    setTablePageSize( size: number ): void {
        this.currentPageSize = size;
        this.setPage(1);
    }

    public setPage( pageNo: number ): void {
        this.currentPage = pageNo;
        this.setCurrentPageData();
    };

    setCurrentPageData() {
        let endPoint: number = this.currentPage * this.currentPageSize;
        this.currentPageData = null;
        this.currentPageData = this.conversionReports.slice( endPoint - this.currentPageSize, endPoint );
    }

    public pageChanged( event: any ): void {
        this.setPage( event.currentPage );
    };

}
