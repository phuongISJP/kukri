import {Component} from '@angular/core';
import {
    localStorageName,
    dailyReportDefaultFromDateDaysBeforeToday,
    periodBase,
    conversionStatus,
    exportFileLocalizationNames,
    periodExportLocalizationNames,
    fixedExportHeaders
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
    ConversionReport
} from '../../../../shared/models'
import {DateBasedReportComponent} from '../date-based-report.component';
import {TranslateService} from 'ng2-translate';

@Component({
    templateUrl: 'conversion-report.component.html'
})

export class ConversionReportComponent extends DateBasedReportComponent {
    conversionReports: ConversionReport[];
    conditions: ConversionReportConditions;
    periodBase = periodBase;
    conversionStatus = conversionStatus;
    selectedConversionTransactionId: string = "";
    exportHeaders = fixedExportHeaders;

    constructor(
            private reportService: ReportService,
            creativeService: CreativeService,
            siteService: SiteService,
            campaignService: CampaignService,
            dateRangePickerService: DateRangePickerService,
            momentService: MomentService,
            private translate: TranslateService,
            private fileService: FileService,
            private localizationService: LocalizationService) {
        super(creativeService, siteService, campaignService, dateRangePickerService, momentService);
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.conversionReport );
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.loadCampaigns();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( dailyReportDefaultFromDateDaysBeforeToday );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new ConversionReportConditions( fromDate, toDate );
    }

    showReport() {
        this.isLoading = true;
        this.isFailed = false;
        this.reportService.getConversionReport(this.siteService.getCurrentSiteId(), this.conditions).subscribe(
            (conversionReports: ConversionReport[]) => {
                localStorage.setItem(localStorageName.conversionReport, JSON.stringify(this.conditions));
                this.conversionReports = conversionReports;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    toggleConversion( conversionTransactionId: string ) {
        if (this.selectedConversionTransactionId != conversionTransactionId) {
            this.selectedConversionTransactionId = conversionTransactionId;
        } else {
            this.selectedConversionTransactionId = '';
        }
    }


    exportConversionReportDataToCSV() {
        let dataWithFlattenedParameters: { [index: number]: Object } = this.flattenParametersOf(this.conversionReports);
        this.addAllParametersNameToHeader(dataWithFlattenedParameters, ["products"]);
        let flattenData: { [index: number]: Object } = this.flattenBasedOnColumnName(dataWithFlattenedParameters, "products");
        let dataForExport: { [index: number]: Object } = this.addHeadersToExportData(flattenData, this.exportHeaders);

        let localizationParameters: { [key: string]: string } = {};
        localizationParameters [periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
        localizationParameters [periodExportLocalizationNames.periodTo] = this.conditions.toDate;

        this.localizationService.localizeWithParameters(exportFileLocalizationNames.conversionReport, localizationParameters).subscribe(
            fileName => {
                this.fileService.downloadCSVFile(dataForExport, fileName);
            });
    }


    flattenParametersOf(data: ConversionReport[]): { [index: number]: Object } {
        let flattenedParameters: { [index: number]: Object } = [];
        let currentIndex: number = 0;
        for (let recordData in data) {
            let flattenedRecord: Object = Object();
            for (let columnName in data[recordData]) {
                if (data[recordData][columnName] instanceof Object) {
                    for (let index in data[recordData][columnName]) {
                        if (data[recordData][columnName][index].name) {
                            flattenedRecord[data[recordData][columnName][index].name] = data[recordData][columnName][index].value ? data[recordData][columnName][index].value: "-empty-parameter-";
                        } else {
                            flattenedRecord[columnName] = data[recordData][columnName];
                        }
                    }
                } else {
                    flattenedRecord[columnName] = data[recordData][columnName];
                }
            }
            flattenedParameters[currentIndex++] = flattenedRecord;
        }
        return flattenedParameters;
    }

    flattenBasedOnColumnName(data: { [index: number]: Object }, columnName: string): { [index: number]: Object } {
        let flattenData: { [index: number]: Object } = {};
        let currentIndex: number = 0;
        for (let index in data) {
            flattenData[currentIndex] = {};
            let tmpRecord: Object = {};
            if (data[index][columnName]) {
                for (let record in data[index][columnName]) {
                    for (let columnNameIndex in data[index]) {
                        if (columnName != columnNameIndex) {
                            tmpRecord[columnNameIndex] = data[index][columnNameIndex];
                        }
                    }
                    for (let recordIndex in data[index][columnName][record]) {
                        tmpRecord[recordIndex] = data[index][columnName][record][recordIndex];
                    }
                    flattenData[currentIndex++] = tmpRecord;
                }
            }
            else {
                flattenData[currentIndex++] = data[index];
            }
        }
        return flattenData;
    }

    addHeadersToExportData(flattenData: { [index: number]: Object }, exportHeader: { [key: string]: string }): { [index: number]: Object } {
        let exportData: { [index: number]: Object } = [];
        let exportDataIndex: number = 1;
        exportData[0] = this.localizeExportHeader(exportHeader);

        for (let flattenedDataIndex in flattenData) {
            exportData[exportDataIndex] = [];
            for (let headerIndex in exportHeader) {
                exportData[exportDataIndex][headerIndex] = flattenData[flattenedDataIndex][headerIndex] != null ? flattenData[flattenedDataIndex][headerIndex] : " -- ";
            }
            exportDataIndex++;
        }
        return exportData;
    }

    localizeExportHeader(exportHeader: { [key: string]: string }): { [key: string]: string } {
        for (let index in exportHeader) {
            exportHeader[index] = this.localizationService.localize(exportHeader[index]);
        }
        return exportHeader;
    }

    addAllParametersNameToHeader(data:{ [index: number]: Object }, exceptFieldNames: string[]): void {
        for (let index in data) {
            for (let fieldName in data[index]) {
                let isSame = false;
                for (let currentHeaderName in this.exportHeaders) {
                    if (this.exportHeaders[currentHeaderName] == fieldName) {
                        isSame = true;
                        break;
                    }
                }
                for (let exceptFieldName of exceptFieldNames){
                    if(fieldName == exceptFieldName){
                        isSame = true;
                        break;
                    }
                }
                if(!isSame){
                    this.exportHeaders[fieldName] = fieldName;
                }
            }
        }
    }

}
