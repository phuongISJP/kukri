import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../common';
import {
    Checkbox
} from '../../../shared/models';
import { env } from '../../../../environments/environment';
import * as momentTz from 'moment-timezone';
import {
    /*SummaryReports,
    CustomReports,
    CustomReportConditions,
    DailyReports,
    DailyReportConditions,
    MonthlyReports,
    MonthlyReportConditions,*/
    ConversionReport,
    ConversionReportConditions,
    Item/*,
    CreativeReport,
    MonthlyDeviceReport,
    DailyDeviceReport,
    DailyCreativeReportConditions,
    DailyCreativeReports,
    MonthlyDeviceReportConditions,
    DailyDeviceReportConditions,
    CreativeReportConditions,
    CampaignReport,
    CampaignReportConditions*/
} from '../../models';
import {
    apiParamSeparator,
    /*exportConversionHeaderKeys,*/
    conversionStatus,
    deviceType,
    apiParamValueSeparator,
    newLineSeparator,
    exportConversionHeaderKeys
} from '../../constants';
import { LocalizationService } from "../common/localization.service";
import { CheckboxNamesPipe } from '../../pipes';

@Injectable()
export class ReportService {

    constructor(
        private apiService: ApiService,
        private localizationService: LocalizationService,
        private checkboxNamesPipe: CheckboxNamesPipe ) { }

    getConversionReport( conditions: ConversionReportConditions,  selectedStatuses: Checkbox[],
            selectedMerchants: string, selectedPublishers: string, selectedCampaigns: string,
            selectedSites: string, selectedDeviceTypes: Checkbox[]): Observable<ConversionReport[]> {
        let parameters: string[] = [
            `fromDate=` + this.createDateParameter( conditions.fromDate ),
            `toDate=` + this.createDateParameter( conditions.toDate ),
            `periodBase=${conditions.selectedPeriodBase}`];

        if ( conditions.conversionIds && conditions.conversionIds.length > 0 ) {
            let conversionIds: string = conditions.conversionIds.replace(/\n/gi, apiParamValueSeparator);
            parameters.push( `conversionIds=${conversionIds}` );
        }

        if ( selectedStatuses && selectedStatuses.length > 0 ) {
            let conversionStatuses: string = this.checkboxNamesPipe.transform( selectedStatuses, apiParamValueSeparator );
            parameters.push( `conversionStatuses=${conversionStatuses}` );
        }

        let merchantAccountIds: string = '';
        if ( conditions.merchantAccountIds && conditions.merchantAccountIds.length > 0 ) {
            merchantAccountIds += conditions.merchantAccountIds.replace(/\n/gi, apiParamValueSeparator);
        }
        if ( selectedMerchants && selectedMerchants.length > 0 ) {
            merchantAccountIds += merchantAccountIds.length > 0 ? 
                    apiParamValueSeparator + selectedMerchants : selectedMerchants;
        }
        if ( merchantAccountIds.length > 0 ) {
            parameters.push( `merchantAccountIds=${merchantAccountIds}` );
        }

        let publisherAccountIds: string = '';
        if ( conditions.publisherAccountIds && conditions.publisherAccountIds.length > 0 ) {
            publisherAccountIds += conditions.publisherAccountIds.replace(/\n/gi, apiParamValueSeparator);
        }
        if ( selectedPublishers && selectedPublishers.length > 0 ) {
            publisherAccountIds += publisherAccountIds.length > 0 ?
                    apiParamValueSeparator + selectedPublishers : selectedPublishers;
        }
        if ( publisherAccountIds.length > 0 ) {
            parameters.push( `publisherAccountIds=${publisherAccountIds}` );
        }

        let campaignIds: string = '';
        if ( conditions.campaignIds && conditions.campaignIds.length > 0 ) {
            campaignIds += conditions.campaignIds.replace(/\n/gi, apiParamValueSeparator);
        }
        if ( selectedCampaigns && selectedCampaigns.length > 0 ) {
            campaignIds += campaignIds.length > 0 ?
                    apiParamValueSeparator + selectedCampaigns : selectedCampaigns;
        }
        if ( campaignIds.length > 0 ) {
            parameters.push( `campaignIds=${campaignIds}` );
        }

        let siteIds: string = '';
        if ( conditions.siteIds && conditions.siteIds.length > 0 ) {
            siteIds += conditions.siteIds.replace(/\n/gi, apiParamValueSeparator);
        }
        if ( selectedSites && selectedSites.length > 0 ) {
            siteIds += siteIds.length > 0 ? apiParamValueSeparator + selectedSites : selectedSites;
        }
        if ( siteIds.length > 0 ) {
            parameters.push( `siteIds=${siteIds}` );
        }

        if ( conditions.transactionIds && conditions.transactionIds.length > 0 ) {
            let transactionIds = conditions.transactionIds.replace(/\n/gi, apiParamValueSeparator);
            parameters.push( `transactionIds=${transactionIds}` );
        }

        if ( conditions.productIds && conditions.productIds.length > 0 ) {
            let productIds = conditions.productIds.replace(/\n/gi, apiParamValueSeparator);
            parameters.push( `productIds=${productIds}` );
        }

        if ( conditions.creativeIds && conditions.creativeIds.length > 0 ) {
            let creativeIds = conditions.creativeIds.replace(/\n/gi, apiParamValueSeparator);
            parameters.push( `creativeIds=${creativeIds}` );
        }

        if ( conditions.resultIds && conditions.resultIds.length > 0 ) {
            let resultIds = conditions.resultIds.replace(/\n/gi, apiParamValueSeparator);
            parameters.push( `resultIds=${resultIds}` );
        }

        if ( conditions.ranks && conditions.ranks.length > 0 ) {
            let ranks = conditions.ranks.replace(/\n/gi, apiParamValueSeparator);
            parameters.push( `ranks=${ranks}` );
        }

        if ( selectedDeviceTypes && selectedDeviceTypes.length > 0 ) {
            let deviceTypes: string = this.checkboxNamesPipe.transform( selectedDeviceTypes, apiParamValueSeparator );
            parameters.push( `deviceTypes=${deviceTypes}` );
        }

        return this.apiService.getData(`/v1/staff/reports/conversion?${parameters.join( apiParamSeparator )}`);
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
        return momentTz.tz( date, this.getTimeZone() ).format();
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

    /**
     * Made public for testing.
     */
    getTimeZone(): string {
        return env.timeZone;
    }
}
