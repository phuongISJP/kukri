import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../common';
import {
    CampaignReport,
    CampaignReportConditions,
    Checkbox,
    ConversionReport,
    ConversionReportConditions,
    DailyReport,
    DailyReportConditions,
    SiteReport,
    SiteReportConditions,
    PublisherOnboardingEmailReport,
    PublisherOnboardingEmailReportConditions
} from '../../models';
import { apiParamSeparator, apiParamValueSeparator, EmailType } from '../../constants';
import { MomentService } from "../common/moment.service";

import { CheckboxNamesPipe } from '../../pipes';

@Injectable()
export class ReportService {

    constructor(
        private apiService: ApiService,
        private checkboxNamesPipe: CheckboxNamesPipe,
        private momentService: MomentService ) {
    }

    /**
     * Returns conversion report.
     * @param {ConversionReportConditions} conditions - the report search condition
     * @param {zoneId} zoneId - zoneId of the country
     * @return conversion report
     */
    getConversionReport( conditions: ConversionReportConditions, zoneId: string ): Observable<ConversionReport> {
        const parameters: string[] = [
            `fromDate=` + this.createDateParameter( conditions.fromDate, zoneId, 0 ),
            `toDate=` + this.createDateParameter( conditions.toDate, zoneId, 1 ),
            `periodBase=${conditions.selectedPeriodBase}`];

        this.createConversionIdsParameter( conditions.conversionIds, parameters );

        this.createSelectedStatusesParameter( conditions.selectedStatuses, parameters );

        this.createMerchantIdsParameter( conditions.merchantIds, conditions.selectedMerchants, parameters );

        this.createPublisherIdsParameter( conditions.publisherIds, conditions.selectedPublishers, parameters );

        this.createCampaignIdsParameter( conditions.campaignIds, conditions.selectedCampaigns, parameters );

        this.createSiteIdsParameter( conditions.siteIds, conditions.selectedSites, parameters );

        this.createVerificationIdsParameter( conditions.verificationIds, parameters );

        this.createProductIdsParameter( conditions.productIds, parameters );

        this.createCreativeIdsParameter( conditions.creativeIds, parameters );

        this.createResultIdsParameter( conditions.resultIds, parameters );

        this.createRanksParameter( conditions.ranks, parameters );

        this.createDeviceTypesParameter( conditions.selectedDeviceTypes, parameters );

        this.createSelectedPublisherAgencyIdParameter( conditions.publisherAgencyId, parameters );

        this.createCountryCodeParameter( conditions.selectedCountryCode, parameters );

        return this.apiService.getData( `/v1/staff/reports/conversion?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * returns campaign report.
     * @param {CampaignReportConditions} conditions - the report search condition
     * @param {zoneId} zoneId - zoneId of the country
     * @return campaign report
     */
    getCampaignReport( conditions: CampaignReportConditions, zoneId: string ): Observable<CampaignReport> {
        let parameters: string[] = [
            `fromDate=` + this.createDateParameter( conditions.fromDate, zoneId, 0 ),
            `toDate=` + this.createDateParameter( conditions.toDate, zoneId, 1 ),
            `periodBase=${conditions.selectedPeriodBase}`];

        this.createPublisherIdsParameter( conditions.publisherIds, conditions.selectedPublishers, parameters );

        this.createSiteIdsParameter( conditions.siteIds, conditions.selectedSites, parameters );

        this.createSiteTypesParameter( conditions.selectedSiteTypes, parameters );

        this.createSiteCategoriesParameter( conditions.selectedSiteCategories, parameters );

        this.createMerchantIdsParameter( conditions.merchantIds, conditions.selectedMerchants, parameters );

        this.createCampaignIdsParameter( conditions.campaignIds, conditions.selectedCampaigns, parameters );

        this.createSelectedCampaignTypesParameter( conditions.selectedCampaignTypes, parameters );

        this.createCampaignCategoriesParameter( conditions.selectedCampaignCategories, parameters );

        this.createSelectedCampaignStatusesParameter( conditions.selectedCampaignStatuses, parameters );

        this.createSelectedStatusesParameter( conditions.selectedStatuses, parameters );

        this.createCountryCodeParameter( conditions.selectedCountryCode, parameters );

        return this.apiService.getData( `/v1/staff/reports/campaign?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * Returns daily report.
     * @param {DailyReportConditions} conditions - the report search condition
     * @param {zoneId} zoneId - zoneId of the country
     * @return daily report
     */
    getDailyReport( conditions: DailyReportConditions, zoneId: string ): Observable<DailyReport> {
        let parameters: string[] = [
            `fromDate=` + this.createDateParameter( conditions.fromDate, zoneId, 0 ),
            `toDate=` + this.createDateParameter( conditions.toDate, zoneId, 1 ),
            `periodBase=${conditions.selectedPeriodBase}`];

        this.createSelectedStatusesParameter( conditions.selectedStatuses, parameters );

        this.createPublisherIdsParameter( conditions.publisherIds, conditions.selectedPublisherIds, parameters );

        this.createMerchantIdsParameter( conditions.merchantIds, conditions.selectedMerchantIds, parameters );

        this.createSiteIdsParameter( conditions.siteIds, conditions.selectedSiteIds, parameters );

        this.createSiteTypesParameter( conditions.selectedSiteTypes, parameters );

        this.createSiteCategoriesParameter( conditions.selectedSiteCategories, parameters );

        this.createCampaignIdsParameter( conditions.campaignIds, conditions.selectedCampaignIds, parameters );

        this.createSelectedCampaignTypesParameter( conditions.selectedCampaignTypes, parameters );

        this.createCampaignCategoriesParameter( conditions.selectedCampaignCategories, parameters );

        this.createSelectedCampaignStatusesParameter( conditions.selectedCampaignStatuses, parameters );

        this.createCountryCodeParameter( conditions.selectedCountryCode, parameters );

        return this.apiService.getData( `/v1/staff/reports/daily?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * Returns site report.
     * @param {SiteReportConditions} conditions - the report search condition
     * @param {zoneId} zoneId - zoneId of the country
     * @return site report
     */
    getSiteReport( conditions: SiteReportConditions, zoneId: string ): Observable<SiteReport> {
        let parameters: string[] = [
            `fromDate=` + this.createDateParameter( conditions.fromDate, zoneId, 0 ),
            `toDate=` + this.createDateParameter( conditions.toDate, zoneId, 1 ),
            `periodBase=${conditions.selectedPeriodBase}`];

        this.createPublisherIdsParameter( conditions.publisherIds, conditions.selectedPublishers, parameters );
        this.createSiteIdsParameter( conditions.siteIds, conditions.selectedSites, parameters );
        this.createSiteTypesParameter( conditions.selectedSiteTypes, parameters );
        this.createSiteCategoriesParameter( conditions.selectedSiteCategories, parameters );
        this.createMerchantIdsParameter( conditions.merchantIds, conditions.selectedMerchants, parameters );
        this.createCampaignIdsParameter( conditions.campaignIds, conditions.selectedCampaigns, parameters );
        this.createSelectedCampaignTypesParameter( conditions.selectedCampaignTypes, parameters );
        this.createCampaignCategoriesParameter( conditions.selectedCampaignCategories, parameters );
        this.createSelectedCampaignStatusesParameter( conditions.selectedCampaignStatuses, parameters );
        this.createSelectedStatusesParameter( conditions.selectedStatuses, parameters );
        this.createSelectedPublisherAgencyIdParameter( conditions.publisherAgencyId, parameters );
        this.createCountryCodeParameter( conditions.selectedCountryCode, parameters );

        return this.apiService.getData( `/v1/staff/reports/site?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * Returns publisher onboarding email report.
     * @param {PublisherOnboardingEmailReportConditions} conditions - the report search condition
     * @return publisher onboarding email report
     */
    getPublisherOnboardingEmailReport( conditions: PublisherOnboardingEmailReportConditions ): Observable<PublisherOnboardingEmailReport[]> {
        const parameters: string[] = [
            `fromDate=${this.encodeURIComponent( conditions.fromDate )}`,
            `toDate=${this.encodeURIComponent(
                    this.momentService.getMomentDate( conditions.toDate ).add( 1, 'days' ).format( 'YYYY-MM-DD' ) )}`,
            `emailTypes=${Object.keys( EmailType ).map(key => EmailType[key]).filter(value => typeof value === 'string').toString()}`
        ];
        this.createSelectedPublisherAgencyIdParameter(conditions.publisherAgencyId, parameters);
        this.createCountryCodeParameter(conditions.countryCode, parameters);

        return this.apiService.getData( `/v1/staff/reports/email?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * Returns date parameter.
     * @param {string} date - the raw date parameter
     * @param {zoneId} zoneId - zoneId of the country
     * @param {number} numberOfDays - number of days need to be added.
     * @return encoded date with zoneId
     */
    createDateParameter( date: string, zoneId: string, numberOfDays: number = 0 ): string {
        const dateTime = this.momentService.addDays( date, zoneId, numberOfDays );
        return this.encodeURIComponent( dateTime.format() );
    }

    /**
     * Returns encoded string.
     * @param {string} str - the string to encode
     * @return encoded string
     */
    encodeURIComponent( str: string ): string {
        return encodeURIComponent( str ).replace( /[- _.!~*'()]/g, function( c ) {
            return '%' + c.charCodeAt( 0 ).toString( 16 );
        });
    }

    /**
     * Create conversion IDs parameter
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
     * Create selected statuses parameter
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
     * Create merchant IDs parameter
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
     * Create publisher IDs parameter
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
     * Create campaign IDs parameter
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
     * Create site IDs parameter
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
     * Create verification IDs parameter
     * @param {string} verificationIds - the verification IDs
     * @param {string[]} parameters - the collected parameters
     */
    createVerificationIdsParameter( verificationIds: string, parameters: string[] ): void {
        if ( verificationIds && verificationIds.length > 0 ) {
            let formattedVerificationIds = verificationIds.replace( /\n/gi, apiParamValueSeparator );
            parameters.push( `verificationIds=${formattedVerificationIds}` );
        }
    }

    /**
     * Create product IDs parameter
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
     * Create creative IDs parameter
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
     * Create result IDs parameter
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
     * Create ranks parameter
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
     * Create device types parameter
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
     * Create site types parameter
     * @param {string} selectedSiteTypes - the selected site types
     * @param {string[]} parameters - the collected parameters
     */
    createSiteTypesParameter( selectedSiteTypes: string, parameters: string[] ) {
        if ( selectedSiteTypes ) {
            parameters.push( `siteTypes=${selectedSiteTypes}` );
        }
    }

    /**
     * Create site categories parameter
     * @param {string} selectedSiteCategories - the selected site categories
     * @param {string[]} parameters - the collected parameters
     */
    createSiteCategoriesParameter( selectedSiteCategories: string, parameters: string[] ) {
        if ( selectedSiteCategories ) {
            parameters.push( `siteCategories=${selectedSiteCategories}` );
        }
    }

    /**
     * Create selected campaign types parameter
     * @param {Checkbox[]} selectedCampaignTypes - the selected campaign types
     * @param {string[]} parameters - the collected parameters
     */
    createSelectedCampaignTypesParameter( selectedCampaignTypes: Checkbox[], parameters: string[] ): void {
        if ( selectedCampaignTypes && selectedCampaignTypes.length > 0 ) {
            let formattedCampaignTypes: string = this.checkboxNamesPipe.transform( selectedCampaignTypes, apiParamValueSeparator );
            parameters.push( `campaignTypes=${formattedCampaignTypes}` );
        }
    }

    /**
     * Create campaign categories parameter
     * @param {string} selectedCampaignCategories - the selected campaign categories
     * @param {string[]} parameters - the collected parameters
     */
    createCampaignCategoriesParameter( selectedCampaignCategories: string, parameters: string[] ) {
        if ( selectedCampaignCategories ) {
            parameters.push( `campaignCategories=${selectedCampaignCategories}` );
        }
    }

    /**
     * create selected campaign statuses parameter
     * @param {Checkbox[]} selectedCampaignStatuses - the selected campaign statuses
     * @param {string[]} parameters - the collected parameters
     */
    createSelectedCampaignStatusesParameter( selectedCampaignStatuses: Checkbox[], parameters: string[] ): void {
        if ( selectedCampaignStatuses && selectedCampaignStatuses.length > 0 ) {
            let formattedCampaignStatuses: string = this.checkboxNamesPipe.transform( selectedCampaignStatuses, apiParamValueSeparator );
            parameters.push( `campaignStatuses=${formattedCampaignStatuses}` );
        }
    }

    /**
     * Create country code parameter.
     *
     * @param {string} countryCode
     *          given country code
     * @param {string[]} parameters
     *          the collected parameters
     */
    createCountryCodeParameter( countryCode: string, parameters: string[] ) {
        if ( countryCode ) {
            parameters.push( `countryCode=${countryCode}` );
        }
    }

    /**
     * Use toFixed function to round number
     * @param {({[index: number]: Object } | any[][])} report
     * @param {number} fractionalDigitCount - the number of number want to round
     */
    roundNumericReportData( report: ( { [index: number]: Object } | any[][] ), fractionalDigitCount: number ) {
        for ( let index1 in report ) {
            for ( let index2 in report[index1] ) {
                let numberToRound = report[index1][index2];
                report[index1][index2] = typeof numberToRound === "number" && !Number.isInteger( numberToRound ) ? numberToRound.toFixed( fractionalDigitCount ) : numberToRound;
            }
        }
    }

    /**
     * Creates selected publisher agency id parameter
     * @param {string} selectedPublisherAgencyId - the selected publisher agency ID
     * @param {string[]} parameters - the collected parameters
     */
    createSelectedPublisherAgencyIdParameter( selectedPublisherAgencyId: number, parameters: string[] ): void {
        if ( selectedPublisherAgencyId > 0 ) {
            parameters.push( `publisherAgencyId=${selectedPublisherAgencyId}` );
        }
    }
    
    sendConversionReportToSQSForDownloading(conditions: ConversionReportConditions, type: string, staffId: string, zoneId: string): Observable<any> {
        const parameters: string[] = [
            `type=` + type ,
            `fromDate=` + this.createDateParameter( conditions.fromDate, zoneId, 0 ),
            `toDate=` + this.createDateParameter( conditions.toDate, zoneId, 1 ),
            `staffId=` + staffId,
            `periodBase=${conditions.selectedPeriodBase}`];

        this.createConversionIdsParameter( conditions.conversionIds, parameters );

        this.createSelectedStatusesParameter( conditions.selectedStatuses, parameters );

        this.createMerchantIdsParameter( conditions.merchantIds, conditions.selectedMerchants, parameters );

        this.createPublisherIdsParameter( conditions.publisherIds, conditions.selectedPublishers, parameters );

        this.createCampaignIdsParameter( conditions.campaignIds, conditions.selectedCampaigns, parameters );

        this.createSiteIdsParameter( conditions.siteIds, conditions.selectedSites, parameters );

        this.createVerificationIdsParameter( conditions.verificationIds, parameters );

        this.createProductIdsParameter( conditions.productIds, parameters );

        this.createCreativeIdsParameter( conditions.creativeIds, parameters );

        this.createResultIdsParameter( conditions.resultIds, parameters );

        this.createRanksParameter( conditions.ranks, parameters );

        this.createDeviceTypesParameter( conditions.selectedDeviceTypes, parameters );

        this.createSelectedPublisherAgencyIdParameter( conditions.publisherAgencyId, parameters );

        this.createCountryCodeParameter( conditions.selectedCountryCode, parameters );

        return this.apiService.getData( `/v1/staff/reports/send-conversion-report-to-sqs?${parameters.join( apiParamSeparator )}` );
    }

    sendCampaignReportToSQSForDownloading(conditions: CampaignReportConditions, type: string, staffId: string, zoneId: string): Observable<any> {

        const parameters: string[] = [
              `type=` + type ,
              `fromDate=` + this.createDateParameter( conditions.fromDate, zoneId, 0 ),
              `toDate=` + this.createDateParameter( conditions.toDate, zoneId, 1 ),
               `staffId=` + staffId,
               `periodBase=${conditions.selectedPeriodBase}`];

       this.createPublisherIdsParameter( conditions.publisherIds, conditions.selectedPublishers, parameters );

       this.createSiteIdsParameter( conditions.siteIds, conditions.selectedSites, parameters );

       this.createSiteTypesParameter( conditions.selectedSiteTypes, parameters );

       this.createSiteCategoriesParameter( conditions.selectedSiteCategories, parameters );

       this.createMerchantIdsParameter( conditions.merchantIds, conditions.selectedMerchants, parameters );

       this.createCampaignIdsParameter( conditions.campaignIds, conditions.selectedCampaigns, parameters );

       this.createSelectedCampaignTypesParameter( conditions.selectedCampaignTypes, parameters );

       this.createCampaignCategoriesParameter( conditions.selectedCampaignCategories, parameters );

       this.createSelectedCampaignStatusesParameter( conditions.selectedCampaignStatuses, parameters );

       this.createSelectedStatusesParameter( conditions.selectedStatuses, parameters );

       this.createCountryCodeParameter( conditions.selectedCountryCode, parameters );

       return this.apiService.getData( `/v1/staff/reports/send-campaign-report-to-sqs?${parameters.join( apiParamSeparator )}` );
    }
}