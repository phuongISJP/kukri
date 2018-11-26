import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../common';
import { Checkbox } from '../../../shared/models';
import { env } from '../../../../environments/environment';
import * as momentTz from 'moment-timezone';
import {
    CampaignReport,
    CampaignReportConditions,
    ConversionReport,
    ConversionReportConditions,
    PublisherSiteReport,
    PublisherSiteReportConditions
} from '../../models';
import { apiParamSeparator, apiParamValueSeparator } from '../../constants';
import { LocalizationService } from "../common/localization.service";
import { MomentService } from "../common/moment.service";
import { CheckboxNamesPipe } from '../../pipes';

@Injectable()
export class ReportService {

    constructor(
        private apiService: ApiService,
        private localizationService: LocalizationService,
        private checkboxNamesPipe: CheckboxNamesPipe,
        private momentService: MomentService) { }

    /**
     * returns conversion report.
     * @param {ConversionReportConditions} conditions - the report search condition
     * @param {Checkbox[]} selectedStatuses - the selected statuses
     * @param {string} selectedMerchants - the selected merchants
     * @param {string} selectedPublishers - the selected publishers
     * @param {string} selectedCampaigns - the selected campaigns
     * @param {string} selectedSites - the selected sites
     * @param {Checkbox[]} selectedDeviceTypes - the selected device types
     * @return conversion report
     */
    getConversionReport( conditions: ConversionReportConditions,  selectedStatuses: Checkbox[],
            selectedMerchants: string, selectedPublishers: string, selectedCampaigns: string,
            selectedSites: string, selectedDeviceTypes: Checkbox[]): Observable<ConversionReport[]> {
        let parameters: string[] = [
            `fromDate=` + this.createDateParameter( conditions.fromDate ),
            `toDate=` + this.createDateParameter( conditions.toDate ),
            `periodBase=${conditions.selectedPeriodBase}`];

        this.createConversionIdsParameter( conditions.conversionIds, parameters );

        this.createSelectedStatusesParameter( selectedStatuses, parameters );

        this.createMerchantIdsParameter( conditions.merchantIds, selectedMerchants, parameters );

        this.createPublisherIdsParameter( conditions.publisherIds, selectedPublishers, parameters );

        this.createCampaignIdsParameter( conditions.campaignIds, selectedCampaigns, parameters );

        this.createSiteIdsParameter( conditions.siteIds, selectedSites, parameters );

        this.createTransactionIdsParameter( conditions.transactionIds, parameters );

        this.createProductIdsParameter( conditions.productIds, parameters );

        this.createCreativeIdsParameter( conditions.creativeIds, parameters );

        this.createResultIdsParameter( conditions.resultIds, parameters );

        this.createRanksParameter( conditions.ranks, parameters );

        this.createDeviceTypesParameter( selectedDeviceTypes, parameters );

        return this.apiService.getData( `/v1/staff/reports/conversion?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * returns campaign report.
     * @param {CampaignReportConditions} conditions - the report search condition
     * @param {Checkbox[]} selectedStatuses - the selected statuses
     * @return campaign report
     */
    getCampaignReport( conditions: CampaignReportConditions,  selectedStatuses: Checkbox[] ): Observable<CampaignReport> {
        let parameters: string[] = [
            `fromDate=` + this.createDateParameter( conditions.fromDate ),
            `toDate=` + this.createDateParameter( this.momentService.plusDays(conditions.toDate, 1) ),
            `periodBase=${conditions.selectedPeriodBase}`];

        this.createSelectedStatusesParameter( selectedStatuses, parameters );

        return this.apiService.getData( `/v1/staff/reports/campaign?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * returns partner site report.
     * @param {CampaignReportConditions} conditions - the report search condition
     * @param {Checkbox[]} selectedStatuses - the selected statuses
     * @return campaign report
     */
    getPartnerSiteReport( conditions: PublisherSiteReportConditions,  selectedStatuses: Checkbox[] ): Observable<PublisherSiteReport> {
        let parameters: string[] = [
            `fromDate=` + this.createDateParameter( conditions.fromDate ),
            `toDate=` + this.createDateParameter( this.momentService.plusDays(conditions.toDate, 1) ),
            `periodBase=${conditions.selectedPeriodBase}`];

        this.createSelectedStatusesParameter( selectedStatuses, parameters );

        return this.apiService.getData( `/v1/staff/reports/partner-site-report?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * returns date parameter.
     * @param {string} date - the raw date parameter
     * @return encoded date with timezone
     */
    createDateParameter( date: string ): string {
        let zonedDateTime: string = this.getZonedDateTime( date );
        return this.encodeURIComponent( zonedDateTime );
    }

    /**
     * returns date with timezone.
     * @param {string} date - the date to format
     * @return date with timezone
     */
    getZonedDateTime( date: string ): string {
        return momentTz.tz( date, this.getTimeZone() ).format();
    }

    /**
     * Made public for testing.
     */
    getTimeZone(): string {
        return env.timeZone;
    }

    /**
     * returns encoded string.
     * @param {string} str - the string to encode
     * @return encoded string
     */
    encodeURIComponent( str: string ): string {
        return encodeURIComponent( str ).replace( /[- _.!~*'()]/g, function ( c ) {
            return '%' + c.charCodeAt( 0 ).toString( 16 );
        } );
    }

    /**
     * create conversion IDs parameter
     * @param {string} conversionIds - the conversion IDs
     * @param {string[]} parameters - the collected parameters
     */
    createConversionIdsParameter( conversionIds: string, parameters: string[] ): void {
        if ( conversionIds && conversionIds.length > 0 ) {
            let formattedConversionIds: string = conversionIds.replace( /\n/gi, apiParamValueSeparator );
            parameters.push( `conversionIds=${formattedConversionIds}` );
        }
    }

    /**
     * create selected statuses parameter
     * @param {Checkbox[]} selectedStatuses - the selected statuses
     * @param {string[]} parameters - the collected parameters
     */
    createSelectedStatusesParameter( selectedStatuses: Checkbox[], parameters: string[] ): void {
        if ( selectedStatuses && selectedStatuses.length > 0 ) {
            let formattedConversionStatuses: string = this.checkboxNamesPipe.transform( selectedStatuses, apiParamValueSeparator );
            parameters.push( `conversionStatuses=${formattedConversionStatuses}` );
        }
    }

    /**
     * create merchant IDs parameter
     * @param {string} merchantIds - the merchant IDs
     * @param {string} selectedMerchants - the selected merchants
     * @param {string[]} parameters - the collected parameters
     */
    createMerchantIdsParameter( merchantIds: string, selectedMerchants: string, parameters: string[] ): void {
        let formattedMerchantIds: string = '';
        if ( merchantIds && merchantIds.length > 0 ) {
            formattedMerchantIds += merchantIds.replace( /\n/gi, apiParamValueSeparator );
        }
        if ( selectedMerchants && selectedMerchants.length > 0 ) {
            formattedMerchantIds += formattedMerchantIds.length > 0 ?
                    apiParamValueSeparator + selectedMerchants : selectedMerchants;
        }
        if ( formattedMerchantIds.length > 0 ) {
            parameters.push( `merchantIds=${formattedMerchantIds}` );
        }
    }

    /**
     * create publisher IDs parameter
     * @param {string} - the publisher IDs
     * @param {string} selectedPublishers - the selected publishers
     * @param {string[]} parameters - the collected parameters
     */
    createPublisherIdsParameter( publisherIds: string, selectedPublishers: string, parameters: string[] ): void {
        let formattedPublisherIds: string = '';
        if ( publisherIds && publisherIds.length > 0 ) {
            formattedPublisherIds += publisherIds.replace( /\n/gi, apiParamValueSeparator );
        }
        if ( selectedPublishers && selectedPublishers.length > 0 ) {
            formattedPublisherIds += formattedPublisherIds.length > 0 ?
                    apiParamValueSeparator + selectedPublishers : selectedPublishers;
        }
        if ( formattedPublisherIds.length > 0 ) {
            parameters.push( `publisherIds=${formattedPublisherIds}` );
        }
    }

    /**
     * create campaign IDs parameter
     * @param {string} campaignIds - the campaign IDs
     * @param {string} selectedCampaigns - the selected campaigns
     * @param {string[]} parameters - the collected parameters
     */
    createCampaignIdsParameter( campaignIds: string, selectedCampaigns: string, parameters: string[] ): void {
        let formattedCampaignIds: string = '';
        if ( campaignIds && campaignIds.length > 0 ) {
            formattedCampaignIds += campaignIds.replace( /\n/gi, apiParamValueSeparator );
        }
        if ( selectedCampaigns && selectedCampaigns.length > 0 ) {
            formattedCampaignIds += formattedCampaignIds.length > 0 ?
                    apiParamValueSeparator + selectedCampaigns : selectedCampaigns;
        }
        if ( formattedCampaignIds.length > 0 ) {
            parameters.push( `campaignIds=${formattedCampaignIds}` );
        }
    }

    /**
     * create site IDs parameter
     * @param {string} siteIds - the site IDs
     * @param {string} selectedSites - the selected dites
     * @param {string[]} parameters - the collected parameters
     */
    createSiteIdsParameter( siteIds: string, selectedSites: string, parameters: string[] ): void {
        let formattedSiteIds: string = '';
        if ( siteIds && siteIds.length > 0 ) {
            formattedSiteIds += siteIds.replace( /\n/gi, apiParamValueSeparator );
        }
        if ( selectedSites && selectedSites.length > 0 ) {
            formattedSiteIds += formattedSiteIds.length > 0 ? apiParamValueSeparator + selectedSites : selectedSites;
        }
        if ( formattedSiteIds.length > 0 ) {
            parameters.push( `siteIds=${formattedSiteIds}` );
        }
    }

    /**
     * create transaction IDs parameter
     * @param {string} transactionIds - the transaction IDs
     * @param {string[]} parameters - the collected parameters
     */
    createTransactionIdsParameter( transactionIds: string, parameters: string[] ): void {
        if ( transactionIds && transactionIds.length > 0 ) {
            let formattedTransactionIds = transactionIds.replace( /\n/gi, apiParamValueSeparator );
            parameters.push( `transactionIds=${formattedTransactionIds}` );
        }
    }

    /**
     * create product IDs parameter
     * @param {string} productIds - the product IDs
     * @param {string[]} parameters - the collected parameters
     */
    createProductIdsParameter( productIds: string, parameters: string[] ): void {
        if ( productIds && productIds.length > 0 ) {
            let formattedProductIds = productIds.replace( /\n/gi, apiParamValueSeparator );
            parameters.push( `productIds=${formattedProductIds}` );
        }
    }

    /**
     * create creative IDs parameter
     * @param {string} creativeIds - the creative IDs
     * @param {string[]} parameters - the collected parameters
     */
    createCreativeIdsParameter( creativeIds: string, parameters: string[] ): void {
        if ( creativeIds && creativeIds.length > 0 ) {
            let formattedCreativeIds = creativeIds.replace( /\n/gi, apiParamValueSeparator );
            parameters.push( `creativeIds=${formattedCreativeIds}` );
        }
    }

    /**
     * create result IDs parameter
     * @param {string} resultIds - the result IDs
     * @param {string[]} parameters - the collected parameters
     */
    createResultIdsParameter( resultIds: string, parameters: string[] ): void {
        if ( resultIds && resultIds.length > 0 ) {
            let formattedResultIds = resultIds.replace( /\n/gi, apiParamValueSeparator );
            parameters.push( `resultIds=${formattedResultIds}` );
        }
    }

    /**
     * create ranks parameter
     * @param {string} ranks - the ranks
     * @param {string[]} parameters - the collected parameters
     */
    createRanksParameter( ranks: string, parameters: string[] ): void {
        if ( ranks && ranks.length > 0 ) {
            let formattedRanks = ranks.replace( /\n/gi, apiParamValueSeparator );
            parameters.push( `ranks=${formattedRanks}` );
        }
    }

    /**
     * create device types parameter
     * @param {Checkbox[]} selectedDeviceTypes - the selected device types
     * @param {string[]} parameters - the collected parameters
     */
    createDeviceTypesParameter( selectedDeviceTypes: Checkbox[], parameters: string[] ): void {
        if ( selectedDeviceTypes && selectedDeviceTypes.length > 0 ) {
            let formattedDeviceTypes: string = this.checkboxNamesPipe.transform( selectedDeviceTypes, apiParamValueSeparator );
        parameters.push( `deviceTypes=${formattedDeviceTypes}` );
        }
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
            } else {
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
        return reportItemWithFlattenedProperty;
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
     * Use toFixed function to round number
     * @param {({[index: number]: Object } | any[][])} report
     * @param {number} fractionalDigitCount - the number of number want to round
     */
    roundNumericReportData(report: ({[index: number]: Object } | any[][]), fractionalDigitCount: number) {
        for (let index1 in report) {
            for (let index2 in report[index1]) {
                let numberToRound = report[index1][index2];
                report[index1][index2] = typeof numberToRound === "number" && !Number.isInteger(numberToRound) ? numberToRound.toFixed(fractionalDigitCount) : numberToRound;
            }
        }
    }
}
