import { Injectable } from "@angular/core";
import {
    apiParamSeparator,
    apiParamValueSeparator
} from "../../constants";
import { HttpResponse } from '@angular/common/http';
import { Observable } from "rxjs";

import {
    CampaignClosureConditions,
    UpsertValidatingCampaignClosure
} from '../../models';
import { campaignClosurePath, campaignClosureFindSummaryPath, campaignClosureRequestSummaryPath, pendingForMerchantPaymentConfigurationsPath } from "../../constants/campaign-closure";
import { ApiService, MomentService } from "../common";


/**
 * Created by Nam.
 */
@Injectable()
export class CampaignClosureService {
    constructor(private apiService: ApiService,
        private momentService: MomentService) { }

    /**
     * Get default campaign closures from Gurkha API.
     * @returns {Observable<any>}
     */
    getDefaultCampaignClosures(conditions: CampaignClosureConditions, limit: number, page: number): Observable<any> {
        let parameters: string[] = [
            `fromDate=${this.createDateParameterForFromMonths(conditions.fromMonth)}`,
            `toDate=${this.createDateParameterForToMonths(conditions.toMonth)}`,
            `page=${page}&limit=${limit}`
        ];
        if (conditions.countryCode) {
            parameters.push(`countryCode=${conditions.countryCode}`);
        }
        if (conditions.selectedCampaignClosureStatus) {
            parameters.push(`status=${conditions.selectedCampaignClosureStatus}`);
        }
        this.createCampaignIdsParameter(conditions.campaignIds, conditions.selectedCampaigns, parameters);
        return this.apiService.getData(campaignClosurePath + `?${parameters.join(apiParamSeparator)}`);
    }

    /**
     * Get paging campaign closures from Gurkha API.
     * @returns {Observable<any>}
     */
    getPagingCampaignClosures(pagePath: string): Observable<any> {
        return this.apiService.getData(pagePath);
    }

    /**
     * Get campaign closure summary from Gurkha API.
     * @returns {Observable<any>}
     */
    findSummary (cacheKey: String): Observable<any> {
        return this.apiService.getData(campaignClosureFindSummaryPath + `?key=${cacheKey}`);
    }

    /**
     * Get cacheKey for summary campaign closure from Gurkha API.
     * @returns {Observable<any>}
     */
    requestSummary (conditions: CampaignClosureConditions): Observable<any> {
        let parameters: string[] = [
            `fromDate=${this.createDateParameterForFromMonths(conditions.fromMonth)}`,
            `toDate=${this.createDateParameterForToMonths(conditions.toMonth)}`
        ];
        if (conditions.countryCode) {
            parameters.push(`countryCode=${conditions.countryCode}`);
        }
        if (conditions.selectedCampaignClosureStatus) {
            parameters.push(`status=${conditions.selectedCampaignClosureStatus}`);
        }
        this.createCampaignIdsParameter(conditions.campaignIds, conditions.selectedCampaigns, parameters);
        return this.apiService.getPlainText(campaignClosureRequestSummaryPath + `?${parameters.join(apiParamSeparator)}`);
    }

    /**
     * Get pending for merchant payment configurations from Gurkha API.
     * @returns {Observable<any>}
     */
    getPendingForMerchantPaymentConfigurations(): Observable<any> {
        return this.apiService.getData(pendingForMerchantPaymentConfigurationsPath);
    }

    /**
     * Update campaign closure status from Gurkha API.
     * @param {campaignClosureIds} campaignClosureIds
     * @returns {Observable<number>}
     */
    updateCampaignClosureStatus (campaignClosureIds: number[], actionType: String, countryCode: string): Observable<number> {
        return this.apiService.postDataAndGetResponseStatus( `/v1/staff/campaign-closure/async-create`,
            {
                "countryCode": countryCode,
                "actionType": actionType,
                "ids": campaignClosureIds
            }
        );
    }

    /**
     * send conditions export campaign closure to Gurkha API for downloading process.
     * @param {CampaignClosureConditions} conditions
     * @returns {Observable<any>}
     */
    asyncExport (conditions: CampaignClosureConditions): Observable<any> {
       const request =
        {
            'countryCode': conditions.countryCode,
            'campaignIds': this.createCampaignIds( conditions.campaignIds, conditions.selectedCampaigns ),
            'fromDate': this.createDateParameterStartDate(conditions.fromMonth),
            'toDate': this.createDateParameterEndDate(conditions.toMonth),
            'status': conditions.selectedCampaignClosureStatus
        };
        return this.apiService.putDataAndExtractResult( '/v1/staff/campaign-closure/async-export', request );
    }

    /**
     * upsert validating campaign closure.
     * @param {UpsertValidatingCampaignClosure} upsertData
     * @returns {Observable<any>}
     */
    upsertValidating (upsertData: UpsertValidatingCampaignClosure): Observable<any> {
        return this.apiService.putDataAndExtractResult( '/v1/staff/campaign-closure/upsert-validating', upsertData );
    }

    /**
     * Returns encoded string.
     * @param {string} str - the string to encode
     * @return encoded string
     */
    encodeURIComponent(str: string): string {
        return encodeURIComponent(str).replace(/[- _.!~*'()]/g, function (c) {
            return '%' + c.charCodeAt(0).toString(16);
        });
    }

    /**
     * Create campaign IDs parameter
     * @param {string} campaignIds - the campaign IDs
     * @param {string} selectedCampaigns - the selected campaigns
     * @param {string[]} parameters - the collected parameters
     */
    createCampaignIdsParameter(campaignIds: string, selectedCampaigns: string, parameters: string[]): void {
        let formattedCampaignIds: string = '';
        if (campaignIds && campaignIds.length > 0) {
            formattedCampaignIds += campaignIds.replace(/\n/gi, apiParamValueSeparator);
        }
        if (selectedCampaigns && selectedCampaigns.length > 0) {
            formattedCampaignIds += formattedCampaignIds.length > 0 ?
                apiParamValueSeparator + selectedCampaigns : selectedCampaigns;
        }
        if (formattedCampaignIds.length > 0) {
            parameters.push(`campaignIds=${formattedCampaignIds}`);
        }
    }

    /**
     * Create campaign IDs
     * @param {string} campaignIds - the campaign IDs
     * @param {string} selectedCampaigns - the selected campaigns
     * @return campaignIds that are formatted.
     */
    createCampaignIds( campaignIds: string, selectedCampaigns: string ): string[] {
        let formattedCampaignIds: string = '';
        if ( campaignIds && campaignIds.length > 0 ) {
            formattedCampaignIds += campaignIds.replace( /\n/gi, apiParamValueSeparator );
        }
        if ( selectedCampaigns && selectedCampaigns.length > 0 ) {
            formattedCampaignIds += formattedCampaignIds.length > 0 ?
                apiParamValueSeparator + selectedCampaigns : selectedCampaigns;
        }
        if ( formattedCampaignIds.length > 0 ) {
            return formattedCampaignIds.split( apiParamValueSeparator );
        }
        return [];
    }

    /**
     * Returns date parameter for from month.
     * @param {string} date - the raw date.
     * @return encoded date with timezone
     */
    createDateParameterForFromMonths(date: string) {
        const dateTime = this.momentService.getStartOfMonthsUtcBy(date);
        return this.encodeURIComponent(dateTime.format());
    }

    /**
     * Returns date parameter for to month.
     * @param {string} date - the raw date.
     * @return encoded date with timezone
     */
    createDateParameterForToMonths(date: string) {
        const dateTime = this.momentService.getEndOfMonthsUtcBy(date);
        return this.encodeURIComponent(dateTime.format());
    }

    /**
     * Returns date parameter start date.
     * @param {string} date - the raw date.
     * @return string date
     */
    createDateParameterStartDate(date: string) {
        return this.momentService.getStartOfMonthsUtcBy(date).format('YYYY-MM-DDTHH:mm:ssZZ');
    }

    /**
     * Returns date parameter end date.
     * @param {string} date - the raw date.
     * @return string date 
     */
    createDateParameterEndDate(date: string) {
        return this.momentService.getEndOfMonthsUtcBy(date).format('YYYY-MM-DDTHH:mm:ssZZ');
    }

}