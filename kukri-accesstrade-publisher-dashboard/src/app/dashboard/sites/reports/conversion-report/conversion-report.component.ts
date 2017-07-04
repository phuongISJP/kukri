import { Component } from '@angular/core';
import { localStorageName, dailyReportDefaultFromDateDaysBeforeToday, periodBase, conversionStatus, exportFileLocalizationNames, periodExportLocalizationNames } from '../../../../shared/constants';
import { ReportService, CreativeService, CampaignService, SiteService, DateRangePickerService, MomentService, LocalizationService, FileService } from '../../../../shared/services';
import { Campaign, ItemGroup, Item, ConversionReportConditions, ConversionReport } from '../../../../shared/models'
import { ThousandsSeparatorPipe } from '../../../../shared/pipes';
import { DateBasedReportComponent } from '../date-based-report.component';
import { TranslateService } from 'ng2-translate';
import {forEach} from "@angular/router/src/utils/collection";

@Component( {
    templateUrl: 'conversion-report.component.html'
})

export class ConversionReportComponent extends DateBasedReportComponent {
    conversionReports: ConversionReport[];
    conditions: ConversionReportConditions;
    periodBase = periodBase;
    conversionStatus = conversionStatus;
    selectedConversionTransactionId: string = "";
    exportHeader = {siteName : "Site",	campaignName : "Campaign Name",	status : "Status", clickTime : "Click Date",	conversionTime : "Occur Date", confirmationTime : "Approved Date", creativeId : "Creative Id", reward : "Reward Amount", transactionAmount : "Total Price", conversionId : "seqNo", sessionId : "Session ID", click_referer: "click_referer" ,	click_url : "click_url", click_user_agent : "click_user_agent", utm_content : "utm_content", utm_source : "utm_source", utm_tool : "utm_tool"}

        constructor(
            private reportService: ReportService,
            private thousandsSeparatorPipe: ThousandsSeparatorPipe,
            creativeService: CreativeService,
            siteService: SiteService,
            campaignService: CampaignService,
            dateRangePickerService: DateRangePickerService,
            momentService: MomentService,
            private translate: TranslateService,
            private fileService: FileService,
            private localizationService: LocalizationService) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService );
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
        this.reportService.getConversionReport( this.siteService.getCurrentSiteId(), this.conditions ).subscribe(
            ( conversionReports: ConversionReport[] ) => {
                localStorage.setItem( localStorageName.conversionReport, JSON.stringify( this.conditions ) );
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

    flattenConversionReportData() {
        let flatData: any[] = [];
        let index: number = 0;
        for(let dataReport of this.conversionReports){
            flatData[index] = {};
            flatData[index] = this.flattenObjectNamePointValue(dataReport);
            index = this.flattenObjectBaseOnColumnName(flatData, "products", index);
        }
        return flatData;
    }

    flattenObjectNamePointValue(data: Object): Object{
        let tmpData: Object = Object();
        for(let index1 in data){
            if(data[index1] instanceof Object){
                for (let index2 in data[index1]){
                    if(data[index1][index2].name && data[index1][index2].value){
                        tmpData[data[index1][index2].name] = data[index1][index2].value;
                    } else {
                        tmpData[index1] = data[index1];
                    }
                }
            }else {
                tmpData[index1] = data[index1];
            }
        }
        return tmpData;
    }

    flattenObjectBaseOnColumnName(data: Object, columnName: string, currentIndex: number): number{
        let flatDataRecord: any[] = data[currentIndex];
        if(flatDataRecord[columnName] && flatDataRecord[columnName].length){
            for (let record of flatDataRecord[columnName]){
                data[currentIndex] = {};
                for (let index in flatDataRecord ){
                    if(columnName != index){
                        data[currentIndex][index] = flatDataRecord[index];
                    }
                }
                for(let recordIndex in record){
                    data[currentIndex][recordIndex] = record[recordIndex];
                }

                currentIndex++;
            }
        }
        else {
            currentIndex++;
        }
        return currentIndex;
    }


    translateExportHeader(): void{
        for (let index in this.exportHeader){
            this.exportHeader[index] = this.localizationService.localize(this.exportHeader[index]);
        }
    }

    reArrangeConversionReportData(): any[][]{
        let data: any[] = [];
        data.push(this.exportHeader);
        let index: number = 1;
        for (let value of this.flattenConversionReportData()){
            data[index] = [];
           for(let headerIndex in this.exportHeader){
               data[index][headerIndex] = value[headerIndex] ? value[headerIndex]: " -- " ;
           }
           index++;
        }
        return data;
    }

    exportConversionReportDataToCSV(){
        this.translateExportHeader();
        let dataForExport: any[][] = this.reArrangeConversionReportData();

        let localizationParameters: {[key:string] : string } = {};
        localizationParameters [periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
        localizationParameters [periodExportLocalizationNames.periodTo] = this.conditions.toDate;

        this.localizationService.localizeWithParameters(exportFileLocalizationNames.conversionReport, localizationParameters).subscribe(
            fileName => {
                this.fileService.downloadCSVFile(dataForExport, fileName);
            });
    }

}
