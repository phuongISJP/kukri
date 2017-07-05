import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';
import { ApiService, LocalizationService } from '../common';
import { SummaryReports, CustomReports, CustomReportConditions, DailyReports, DailyReportConditions, MonthlyReports, MonthlyReportConditions, ConversionReport, ConversionReportConditions, CreativeReport, MonthlyDeviceReport, DailyDeviceReport, DailyCreativeReportConditions, DailyCreativeReports } from '../../models';
import { apiParamSeparator, localStorageName, conversionStatus, deviceType } from '../../constants';

@Injectable()
export class ReportService {
    constructor(
        private http: Http,
        private apiService: ApiService,
        private localizationService: LocalizationService) { }

    getDailyReport( siteId: number, conditions: DailyReportConditions, isInDateRangeComparison: boolean ): Observable<DailyReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( isInDateRangeComparison ) {
            parameters.push( `compareFromDate=${conditions.compareFromDate}` );
            parameters.push( `compareToDate=${conditions.compareToDate}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/custom?${parameters.join( apiParamSeparator )}` );
    }

    getMonthlyReport( siteId: number, conditions: MonthlyReportConditions, isInMonthRangeComparison: boolean ): Observable<MonthlyReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromMonth=${conditions.fromMonth}`,
            `toMonth=${conditions.toMonth}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( isInMonthRangeComparison ) {
            parameters.push( `compareFromMonth=${conditions.compareFromMonth}` );
            parameters.push( `compareToMonth=${conditions.compareToMonth}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/monthly?${parameters.join( apiParamSeparator )}` );
    }

    getCustomReport( siteId: number, conditions: CustomReportConditions, isInDateRangeComparison: boolean ): Observable<CustomReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( conditions.selectedDeviceType != deviceType.all ) {
            parameters.push( `deviceType=${conditions.selectedDeviceType}` );
        }

        if ( isInDateRangeComparison ) {
            parameters.push( `compareFromDate=${conditions.compareFromDate}` );
            parameters.push( `compareToDate=${conditions.compareToDate}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );

            if ( conditions.selectedCreativeId && Number( conditions.selectedCreativeId ) > 0 ) {
                parameters.push( `creativeId=${conditions.selectedCreativeId}` );
            }
        }

        return this.apiService.getData( `/v1/publishers/me/reports/custom?${parameters.join( apiParamSeparator )}` );
    }

    getSummaryReport(): Observable<SummaryReports> {
        return this.apiService.getData( `/v1/publishers/me/reports/summary` );
    }
    
    getConversionReport( siteId: number, conditions: ConversionReportConditions ): Observable<ConversionReport[]> {
        let parameters: string[] = [
                                    `siteId=${siteId}`,
                                    `fromDate=${conditions.fromDate}`,
                                    `toDate=${conditions.toDate}`,
                                    `periodBase=${conditions.selectedPeriodBase}`,
                                    `conversionStatuses=${conditions.selectedConversionStatus}`];
    
        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }
        
        return this.apiService.getData(`/v1/publishers/me/reports/conversion?${parameters.join( apiParamSeparator )}`);
    }
    
    getCreativeReport( siteId: number, conditions: DailyReportConditions, isInDateRangeComparison: boolean ): Observable<CreativeReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( isInDateRangeComparison ) {
            parameters.push( `compareFromDate=${conditions.compareFromDate}` );
            parameters.push( `compareToDate=${conditions.compareToDate}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/creative?${parameters.join( apiParamSeparator )}` );
    }
    
    getMonthlyDeviceReport( siteId: number, conditions: MonthlyReportConditions ): Observable<MonthlyDeviceReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromMonth=${conditions.fromMonth}`,
            `toMonth=${conditions.toMonth}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/monthly/device?${parameters.join( apiParamSeparator )}` );
    }
    
    getDailyDeviceReport( siteId: number, conditions: DailyReportConditions ): Observable<DailyDeviceReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/daily/device?${parameters.join( apiParamSeparator )}` );
    }
    
    getDailyCreativeReport( siteId: number, conditions: DailyCreativeReportConditions, isInDateRangeComparison: boolean ): Observable<DailyCreativeReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( isInDateRangeComparison ) {
            parameters.push( `compareFromDate=${conditions.compareFromDate}` );
            parameters.push( `compareToDate=${conditions.compareToDate}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );

            if ( conditions.selectedCreativeId && Number( conditions.selectedCreativeId ) > 0 ) {
                parameters.push( `creativeId=${conditions.selectedCreativeId}` );
            }
        }

        return this.apiService.getData( `/v1/publishers/me/reports/custom?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * Make data flatten
     * @param data - an Object with element look like this: {foo: { 0: {name: name1, value: value1}, 1: {name: name2, value: value2}} }
     * @returns {Object} - format look like this {name1: value1, name2: value2}
     */
    flattenObjectNamePointValue(data: Object): any[]{
        let namePointValueData: any[] = [];
        let currentIndex = 0;
        for(let recordData in data){
            let tmpData: Object = Object();
            for(let columnName in data[recordData]){
                if(data[recordData][columnName] instanceof Object){
                    for (let index in data[recordData][columnName]){
                        if(data[recordData][columnName][index].name && data[recordData][columnName][index].value){
                            tmpData[data[recordData][columnName][index].name] = data[recordData][columnName][index].value;
                        } else {
                            tmpData[columnName] = data[recordData][columnName];
                        }
                    }
                }else {
                    tmpData[columnName] = data[recordData][columnName];
                }
            }
            namePointValueData[currentIndex++] = tmpData;
        }
        return namePointValueData;
    }

    /**
     * Make flatten data every
     * @param data - an Object with element look like this: {foo: { 0: {index1: value1, index2: value2, index3: value3}, 1: {index1: value4, index2: value5, index3: value6}}, indexn: valuex ... }
     * index:valuex are flatten Object elements
     * 0: {index1: value1, index2: value2, index3: value3} and 1: {index1: value4, index2: value5, index3: value6} are un-flatten elements
     * @param columnName - should be key of un-flatten element, this exp case it should be "foo"
     * @returns {any[]} - Will make a new record with duplicate index:valuex and 1 un-flatten element like { {index1: value1, index2: value2, index3: value3, indexn: valuex}, {index1: value4, index2: value5, index3: value6, indexn: valuex} }
     */
    flattenObjectBaseOnColumnName(data: Object, columnName: string): Object{
        let flattenData = {};
        let currentIndex = 0;
        for(let index in data )
        {
            flattenData[currentIndex] = {};
            let tmpRecord: Object = {};
            if(data[index][columnName]){
                for (let record in data[index][columnName]){
                    for (let columnNameIndex in data[index] ){
                        if(columnName != columnNameIndex){
                            tmpRecord[columnNameIndex] = data[index][columnNameIndex];
                        }
                    }
                    for(let recordIndex in data[index][columnName][record]){
                        tmpRecord[recordIndex] = data[index][columnName][record][recordIndex];
                    }
                    flattenData[currentIndex++] = tmpRecord;
                }
            }
            else{
                flattenData[currentIndex++] = data[index];
            }
        }
        return flattenData;
    }

    /**
     * Re-arrange data follow exportHeader index
     * @param flattenData
     * @param exportHeader - Object type
     * @returns {any[]}
     */
    reArrangeDataWithHeaderObject(flattenData: Object, exportHeader: Object): any[][]{
        let data: any[] = [];
        let index: number = 1;
        let localizedExportHeader: Object = this.localizeExportHeaderObject(exportHeader);
        data.push(localizedExportHeader);
        for (let dataIndex in flattenData){
            data[index] = [];
            for(let headerIndex in exportHeader){
                data[index][headerIndex] = flattenData[dataIndex][headerIndex] || flattenData[dataIndex][headerIndex] == 0  ? flattenData[dataIndex][headerIndex]: " -- " ;
            }
            index++;
        }
        return data;
    }

    /**
     * Re-arrange data follow exportHeader index
     * @param flattenData
     * @param exportHeader - string array type
     * @returns {any[]}
     */
    reArrangeDataHeaderArray(flattenData: Object, exportHeader: string[]): string[][]{
        let data: any[] = [];
        let index: number = 1;
        let headerDataIndex: string[] = exportHeader.slice();
        this.localizeExportHeaderArray(headerDataIndex);
        data.push(headerDataIndex);
        for (let dataIndex in flattenData){
            data[index] = [];
            for(let headerValue of exportHeader){
                data[index][headerValue] = flattenData[dataIndex][headerValue] || flattenData[dataIndex][headerValue] == 0 ? flattenData[dataIndex][headerValue]: " -- " ;
            }
            index++;
        }
        return data;
    }


    /**
     * localize export header title
     * @param exportHeader - Object type
     */
    localizeExportHeaderObject(exportHeader: (Object)): (Object){
        for (let index in exportHeader){
            exportHeader[index] = this.localizationService.localize(exportHeader[index]);
        }
        return exportHeader;
    }

    /**
     * Localize export header title
     * @param exportHeader - string array type
     */
    localizeExportHeaderArray(exportHeader: string[]): void {
       this.localizationService.localizeMultiple(exportHeader);
    }


}