import {Component} from '@angular/core';
import {
    localStorageName,
    dailyReportDefaultFromDateDaysBeforeToday,
    periodBase,
    conversionStatus,
    exportFileLocalizationNames,
    periodExportLocalizationNames,
    exportFixedHeader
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
    exportCurrentHeaderFields = exportFixedHeader;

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
        this.loadConditions(localStorageName.conversionReport);
        this.initDateRangePicker(this.conditions.fromDate, this.conditions.toDate);
        this.loadCampaigns();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore(dailyReportDefaultFromDateDaysBeforeToday);
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new ConversionReportConditions(fromDate, toDate);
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

    toggleConversion(conversionTransactionId: string) {
        if (this.selectedConversionTransactionId != conversionTransactionId) {
            this.selectedConversionTransactionId = conversionTransactionId;
        } else {
            this.selectedConversionTransactionId = '';
        }
    }


    exportConversionReportDataToCSV() {
        let dataWithFlattenParams: { [index: number]: Object } = this.flattenObjectForParamsElement(this.conversionReports);
        this.addAllParamsNameToHeader(dataWithFlattenParams);
        let flattenData: { [index: number]: Object } = this.flattenObjectBaseOnColumnName(dataWithFlattenParams, "products");
        let dataForExport: { [index: number]: Object } = this.reArrangeDataWithHeaderObject(flattenData, this.exportCurrentHeaderFields);

        let localizationParameters: { [key: string]: string } = {};
        localizationParameters [periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
        localizationParameters [periodExportLocalizationNames.periodTo] = this.conditions.toDate;

        this.localizationService.localizeWithParameters(exportFileLocalizationNames.conversionReport, localizationParameters).subscribe(
            fileName => {
                this.fileService.downloadCSVFile(dataForExport, fileName);
            });
    }


    flattenObjectForParamsElement(data: ConversionReport[]): { [index: number]: Object } {
        let namePointValueData: { [index: number]: Object } = [];
        let currentIndex: number = 0;
        for (let recordData in data) {
            let tmpData: Object = Object();
            for (let columnName in data[recordData]) {
                if (data[recordData][columnName] instanceof Object) {
                    for (let index in data[recordData][columnName]) {
                        if (data[recordData][columnName][index].name && data[recordData][columnName][index].value) {
                            tmpData[data[recordData][columnName][index].name] = data[recordData][columnName][index].value;
                        } else {
                            tmpData[columnName] = data[recordData][columnName];
                        }
                    }
                } else {
                    tmpData[columnName] = data[recordData][columnName];
                }
            }
            namePointValueData[currentIndex++] = tmpData;
        }
        return namePointValueData;
    }

    flattenObjectBaseOnColumnName(data: { [index: number]: Object }, columnName: string): { [index: number]: Object } {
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

    reArrangeDataWithHeaderObject(flattenData: { [index: number]: Object }, exportHeader: { [key: string]: string }): { [index: number]: Object } {
        let data: { [index: number]: Object } = [];
        let index: number = 1;
        data[0] = this.localizeExportHeaderObject(exportHeader);

        for (let dataIndex in flattenData) {
            data[index] = [];
            for (let headerIndex in exportHeader) {
                data[index][headerIndex] = flattenData[dataIndex][headerIndex] || flattenData[dataIndex][headerIndex] == 0 ? flattenData[dataIndex][headerIndex] : " -- ";
            }
            index++;
        }
        return data;
    }

    localizeExportHeaderObject(exportHeader: { [key: string]: string }): { [key: string]: string } {
        for (let index in exportHeader) {
            exportHeader[index] = this.localizationService.localize(exportHeader[index]);
        }
        return exportHeader;
    }

    addAllParamsNameToHeader(data:{ [index: number]: Object }): void {
        for (let index in data) {
            for (let fieldName in data[index]) {
                let isSame = false;
                for (let currentHeaderName in this.exportCurrentHeaderFields) {
                    if (this.exportCurrentHeaderFields[currentHeaderName] == fieldName) {
                        isSame = true;
                        break;
                    }
                }
                if(!isSame){
                    this.exportCurrentHeaderFields[fieldName] = fieldName;
                }
            }
        }
    }

}
