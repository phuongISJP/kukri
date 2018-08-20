import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../common';
import { env } from '../../../../environments/environment';
import * as momentTz from 'moment-timezone';
import {
    SummaryReports,
    CustomReports,
    CustomReportConditions,
    DailyReports,
    DailyReportConditions,
    MonthlyReports,
    MonthlyReportConditions,
    ConversionReport,
    ConversionReportConditions,
    CreativeReport,
    MonthlyDeviceReport,
    DailyDeviceReport,
    DailyCreativeReportConditions,
    DailyCreativeReports,
    MonthlyDeviceReportConditions,
    DailyDeviceReportConditions,
    CreativeReportConditions,
    CampaignReport,
    CampaignReportConditions
} from '../../models';
import {
    apiParamSeparator,
    exportConversionHeaderKeys,
    conversionStatus,
    deviceType
} from '../../constants';
import { LocalizationService } from "../common/localization.service";

@Injectable()
export class ReportService {

    timeZone: string = env.timeZone;

    constructor(
        private apiService: ApiService,
        private localizationService: LocalizationService ) { }

    getDailyReport( siteId: number, conditions: DailyReportConditions, isInDateRangeComparison: boolean ): Observable<DailyReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`,
            `periodBase=${conditions.selectedPeriodBase}`];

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

    getNewDailyReport( siteId: number, conditions: DailyReportConditions, isInDateRangeComparison: boolean ): Observable<DailyReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=` + this.createDateParameter( conditions.fromDate ),
            `toDate=` + this.createDateParameter( conditions.toDate ),
            `periodBase=${conditions.selectedPeriodBase}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( isInDateRangeComparison ) {
            parameters.push( `compareFromDate=` + this.createDateParameter( conditions.compareFromDate ) );
            parameters.push( `compareToDate=` + this.createDateParameter( conditions.compareToDate ) );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/new/reports/custom?${parameters.join( apiParamSeparator )}` );
    }

    getMonthlyReport( siteId: number, conditions: MonthlyReportConditions, isInMonthRangeComparison: boolean ): Observable<MonthlyReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromMonth=${conditions.fromMonth}`,
            `toMonth=${conditions.toMonth}`,
            `periodBase=${conditions.selectedPeriodBase}`];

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

    getNewMonthlyReport( siteId: number, conditions: MonthlyReportConditions, isInMonthRangeComparison: boolean ): Observable<MonthlyReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromMonth=` + this.createDateParameter( conditions.fromMonth ),
            `toMonth=` + this.createDateParameter( conditions.toMonth ),
            `periodBase=${conditions.selectedPeriodBase}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( isInMonthRangeComparison ) {
            parameters.push( `compareFromMonth=` + this.createDateParameter( conditions.compareFromMonth ) );
            parameters.push( `compareToMonth=` + this.createDateParameter( conditions.compareToMonth ) );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/new/reports/monthly?${parameters.join( apiParamSeparator )}` );
    }

    getCustomReport( siteId: number, conditions: CustomReportConditions, isInDateRangeComparison: boolean ): Observable<CustomReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`,
            `periodBase=${conditions.selectedPeriodBase}`];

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

    getNewCustomReport( siteId: number, conditions: CustomReportConditions, isInDateRangeComparison: boolean ): Observable<CustomReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=` + this.createDateParameter( conditions.fromDate ),
            `toDate=` + this.createDateParameter( conditions.toDate ),
            `periodBase=${conditions.selectedPeriodBase}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( conditions.selectedDeviceType != deviceType.all ) {
            parameters.push( `deviceType=${conditions.selectedDeviceType}` );
        }

        if ( isInDateRangeComparison ) {
            parameters.push( `compareFromDate=` + this.createDateParameter( conditions.compareFromDate ) );
            parameters.push( `compareToDate=` + this.createDateParameter( conditions.compareToDate ) );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );

            if ( conditions.selectedCreativeId && Number( conditions.selectedCreativeId ) > 0 ) {
                parameters.push( `creativeId=${conditions.selectedCreativeId}` );
            }
        }

        return this.apiService.getData( `/v1/publishers/me/new/reports/custom?${parameters.join( apiParamSeparator )}` );
    }

    getSummaryReport(): Observable<SummaryReports> {
        return this.apiService.getData( `/v1/publishers/me/reports/summary` );
    }

    getNewSummaryReport(): Observable<SummaryReports> {
        return this.apiService.getData( `/v1/publishers/me/new/reports/summary` );
    }

    getConversionReport( siteId: number, conditions: ConversionReportConditions ): Observable<ConversionReport[]> {
        let parameters: string[] = [
                                    `siteId=${siteId}`,
                                    `fromDate=${conditions.fromDate}`,
                                    `toDate=${conditions.toDate}`,
                                    `periodBase=${conditions.selectedPeriodBase}`];
        if (conditions.selectedConversionStatus != conversionStatus.all){
            parameters.push(`conversionStatuses=${conditions.selectedConversionStatus}`);
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData(`/v1/publishers/me/reports/conversion?${parameters.join( apiParamSeparator )}`);
    }

    getNewConversionReport( siteId: number, conditions: ConversionReportConditions ): Observable<ConversionReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=` + this.createDateParameter( conditions.fromDate ),
            `toDate=` + this.createDateParameter( conditions.toDate ),
            `periodBase=${conditions.selectedPeriodBase}`];
        if (conditions.selectedConversionStatus != conversionStatus.all){
            parameters.push(`conversionStatuses=${conditions.selectedConversionStatus}`);
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData(`/v1/publishers/me/new/reports/conversion?${parameters.join( apiParamSeparator )}`);
    }

    getCreativeReport( siteId: number, conditions: CreativeReportConditions ): Observable<CreativeReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`,
            `periodBase=${conditions.selectedPeriodBase}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/creative?${parameters.join( apiParamSeparator )}` );
    }

    getNewCreativeReport( siteId: number, conditions: CreativeReportConditions ): Observable<CreativeReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=` + this.createDateParameter( conditions.fromDate ),
            `toDate=` + this.createDateParameter( conditions.toDate ),
            `periodBase=${conditions.selectedPeriodBase}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/new/reports/creative?${parameters.join( apiParamSeparator )}` );
    }

    getCampaignReport( siteId: number, conditions: CampaignReportConditions ): Observable<CampaignReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`,
            `periodBase=${conditions.selectedPeriodBase}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/campaign?${parameters.join( apiParamSeparator )}` );
    }

    getNewCampaignReport( siteId: number, conditions: CampaignReportConditions ): Observable<CampaignReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=` + this.createDateParameter( conditions.fromDate ),
            `toDate=` + this.createDateParameter( conditions.toDate ),
            `periodBase=${conditions.selectedPeriodBase}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        return this.apiService.getData( `/v1/publishers/me/new/reports/campaign?${parameters.join( apiParamSeparator )}` );
    }

    getMonthlyDeviceReport( siteId: number, conditions: MonthlyDeviceReportConditions ): Observable<MonthlyDeviceReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromMonth=${conditions.fromMonth}`,
            `toMonth=${conditions.toMonth}`,
            `periodBase=${conditions.selectedPeriodBase}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/monthly/device?${parameters.join( apiParamSeparator )}` );
    }

    getNewMonthlyDeviceReport( siteId: number, conditions: MonthlyDeviceReportConditions ): Observable<MonthlyDeviceReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromMonth=` + this.createDateParameter( conditions.fromMonth ),
            `toMonth=` + this.createDateParameter( conditions.toMonth ),
            `periodBase=${conditions.selectedPeriodBase}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/new/reports/monthly/device?${parameters.join( apiParamSeparator )}` );
    }

    getDailyDeviceReport( siteId: number, conditions: DailyDeviceReportConditions ): Observable<DailyDeviceReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`,
            `periodBase=${conditions.selectedPeriodBase}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/daily/device?${parameters.join( apiParamSeparator )}` );
    }

    getNewDailyDeviceReport( siteId: number, conditions: DailyDeviceReportConditions ): Observable<DailyDeviceReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=` + this.createDateParameter( conditions.fromDate ),
            `toDate=` + this.createDateParameter( conditions.toDate ),
            `periodBase=${conditions.selectedPeriodBase}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/new/reports/daily/device?${parameters.join( apiParamSeparator )}` );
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

    getNewDailyCreativeReport( siteId: number, conditions: DailyCreativeReportConditions, isInDateRangeComparison: boolean ): Observable<DailyCreativeReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=` + this.createDateParameter( conditions.fromDate ),
            `toDate=` + this.createDateParameter( conditions.toDate )];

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

        return this.apiService.getData( `/v1/publishers/me/new/reports/custom?${parameters.join( apiParamSeparator )}` );
    }

     /**
     * Flattens propertyToFlatten in originalReport. For example:
     *[
     *    {
     *        "conversionId": 123456,
     *        "products": [
     *            {
     *                "id": "someProductId",
     *                "reward": 15,
     *                "productConversionId": 123456
     *            },
     *            {
     *                "id": "someOtherProductId",
     *                "reward": 150,
     *                "productConversionId": 654321
     *            }
     *        ]
     *    }
     *]
     *
     * Will become
     *
     *[
     *    {
     *        "conversionId": 123456,
     *        "id": "someProductId",
     *        "reward": 15,
     *        "productConversionId": 123456
     *    },
     *    {
     *        "conversionId": 123456,
     *        "id": "someOtherProductId",
     *        "reward": 150,
     *        "productConversionId": 654321
     *    }
     *]
     * @param {Object} originalReport - an Object has structure like example above
     * @param {string} propertyToFlatten - should be key of un-flattened element, this exp case it should be "products"
     * @returns {any[]} every element of Object propertyToFlatten will be attached with originalReport element to make a new record, then return a set of these records
     */
     flattenPropertyOfReport( originalReport: { [index: number]: Object }, propertyToFlatten: string ): { [index: number]: Object } {
         let reportWithFlattenedProperty: { [index: number]: Object } = {};
         let currentIndex: number = 0;
         for ( let originalReportIndex in originalReport ) {
             let originalReportItem: Object = originalReport[originalReportIndex];
             let originalPropertyToFlatten: Object = originalReportItem[propertyToFlatten];
             reportWithFlattenedProperty[currentIndex] = {};
             if ( originalPropertyToFlatten ) {
                 for ( let recordIndex in originalPropertyToFlatten ) {
                     reportWithFlattenedProperty[currentIndex++] = this.getFlattenedProperties( originalPropertyToFlatten[recordIndex], originalReportItem, propertyToFlatten );
                 }
             }
             else {
                 originalReportItem[exportConversionHeaderKeys[exportConversionHeaderKeys.productConversionId]] = originalReportItem[exportConversionHeaderKeys[exportConversionHeaderKeys.conversionId]];
                 reportWithFlattenedProperty[currentIndex++] = originalReportItem;
             }
         }
         return reportWithFlattenedProperty;
     }

      /**
       * Get all properties from  originalPropertyToFlatten and all properties from originalReportItem except originalPropertyToFlattenRecord
       * @param {Object} originalPropertyToFlattenRecord - 1 record of un-flattened data;
       * @param {Object} originalReportItem - 1 record of Report data
       * @param {string} propertyToFlatten - un-flattened property name
       * @return {Object} - return a flattened record
       */
      getFlattenedProperties( originalPropertyToFlatten: Object, originalReportItem: Object, propertyToFlatten: string ) {
          let reportItemWithFlattenedProperty: Object = {};
          for ( let originalReportPropertyName in originalReportItem ) {
              if ( propertyToFlatten != originalReportPropertyName ) {
                  reportItemWithFlattenedProperty[originalReportPropertyName] = originalReportItem[originalReportPropertyName];
              }
          }
          for ( let innerProperty in originalPropertyToFlatten ) {
              reportItemWithFlattenedProperty[innerProperty] = originalPropertyToFlatten[innerProperty];
          }
          if ( propertyToFlatten == exportConversionHeaderKeys[exportConversionHeaderKeys.products] ) {
              reportItemWithFlattenedProperty[exportConversionHeaderKeys[exportConversionHeaderKeys.totalPrice]]
                  = originalPropertyToFlatten[exportConversionHeaderKeys[exportConversionHeaderKeys.unitPrice]]
                  * originalPropertyToFlatten[exportConversionHeaderKeys[exportConversionHeaderKeys.quantity]];
          }
          return reportItemWithFlattenedProperty;
      }

    /**
     * Use toFixed function to round number
     * @param {({[index: number]: Object } | any[][])} report
     * @param {number} fractionalDigitCount - the number of number want to round
     */
    roundNumericReportData(report: ({[index: number]: Object } | any[][]), fractionalDigitCount: number){
          for (let index1 in report){
              for (let index2 in report[index1]){
                  report[index1][index2] = typeof report[index1][index2] === "number" && !Number.isInteger(report[index1][index2]) ? report[index1][index2].toFixed(fractionalDigitCount) : report[index1][index2];
              }
          }
      }

    /**
     *  Add headers to Export Data and base on headers to get suitable data;
     * @param rawReport
     * @param exportHeader
     * @returns {string[][]}
     */
    addHeadersToExportData(rawReport: { [index: number]: Object }, exportHeader: string[]): string[][] {
        let exportData: string[][] = [];
        let exportDataIndex: number = 1;
        let localizedExportHeader: string[] = exportHeader.slice();
        this.localizationService.localizeMultiple(localizedExportHeader);
        exportData.push(localizedExportHeader);
        for(let rawReportIndex in rawReport) {
            exportData[exportDataIndex] = [];
            for(let headerKey of exportHeader) {
                exportData[exportDataIndex][headerKey] = rawReport[rawReportIndex][headerKey] != null ? rawReport[rawReportIndex][headerKey] : "--";
            }
            exportDataIndex++;
        }
        return exportData;
    }

    /**
     * returns date parameter.
     * @param {string} date - the raw date parameter
     * @return encoded date with timezone
     */
    createDateParameter( date: string ) {
        let zonedDateTime: string = this.getZonedDateTime( date );
        return this.encodeURIComponent( zonedDateTime );
    }

    /**
     * returns date with timezone.
     * @param {string} date - the date to format
     * @return date with timezone
     */
    getZonedDateTime( date: string ) {
        return momentTz.tz( date, this.timeZone ).format();
    }

    /**
     * returns encoded string.
     * @param {string} str - the string to encode
     * @return encoded string
     */
    encodeURIComponent( str: string ) {
        return encodeURIComponent( str ).replace( /[- _.!~*'()]/g, function ( c ) {
            return '%' + c.charCodeAt( 0 ).toString( 16 );
        } );
    }
}
