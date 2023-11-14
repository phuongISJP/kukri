import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {ApiService, MomentService} from '../../common';
import {
    AutoUpdateConversionCondition,
    AutoUpdateConversionRankCreatePayload,
    AutoUpdateConversionRankSettingDetails,
    AutoUpdateConversionRankUpdatePayload,
    ConversionRank,
    ConversionRankHistories,
} from '../../../models';
import {apiParamSeparator, apiParamValueSeparator} from '../../../constants';

@Injectable()
export class AutoUpdateRankService {
    constructor(
        private apiService: ApiService,
        private momentService: MomentService
    ) {
    }

    /**
     * Returns conversion rank settings.
     * @param {AutoUpdateConversionCondition} conditions - the conversion rank settings search condition
     * @param {string} zoneID - zoneID of the country
     * @return Conversion rank settings report
     */
    getRankSettings(
        conditions: AutoUpdateConversionCondition,
        zoneId: string
    ): Observable<any> {
        const parameters: string[] = [
            `page=${conditions.page}`,
            `limit=${conditions.pageSize}`,
            `calculationType=${conditions.calculationType}`,
            `status=${conditions.status}`,
            `fromDate=` + this.createDateParameter(conditions.fromDate, zoneId),
            `toDate=` + this.createDateParameter(conditions.toDate, zoneId),
        ];

        this.createCampaignIdsParameter(conditions.campaignIds, parameters);
        this.createPublisherIdsParameter(conditions.publisherIds, parameters);
        return this.apiService.getData(
            `/v1/staff/conversion/automatic-update-rank-settings?${parameters.join(
                apiParamSeparator
            )}`
        );
    }

    /**
     * Returns conversion rank setting histories.
     * @param {string} ID - the ID of conversion rank setting
     * @return {ConversionRankHistories []} collected of conversion rank histories.
     */
    getRankSettingsHistories(id: string): Observable<ConversionRankHistories[]> {
        return this.apiService.getData(
            `/v1/staff/conversion/automatic-update-conversion-rank-histories/${id}`
        );
    }

    /**
     * Returns conversion rank setting details.
     * @param {string} ID - the ID of conversion rank setting
     * @return {AutoUpdateConversionRankSettingDetails} conversion rank details.
     */
    getConversionRankSettingDetails(id: string): Observable<AutoUpdateConversionRankSettingDetails> {
        return this.apiService.getData(
            `/v1/staff/automatic-update-conversion-rank-settings/${id}`
        );
    }

    /**
     * Create new conversion rank settings via Gurkha API
     * @param {AutoUpdateConversionRankCreatePayload} payload - data for create new conversion rank settings
     * @param {string} zoneID - zoneID of the country
     * @returns {Observable<number>}
     */
    createConversionRankSettings(
        payload: AutoUpdateConversionRankCreatePayload,
        zoneId: string
    ): Observable<number> {
        payload.fromDate = this.momentService.changeDateFormatFor(
            payload.fromDate,
            zoneId
        );
        payload.toDate = this.momentService.changeDateFormatFor(
            payload.toDate,
            zoneId
        );
        return this.apiService.postDataAndGetResponseStatus(
            `/v1/staff/conversion/create-automatic-update-rank-settings`,
            payload
        );
    }

    /**
     * Update conversion rank settings via Gurkha API
     * @param {AutoUpdateConversionRankUpdatePayload} payload - data for updating the conversion rank settings
     * @returns {Observable<boolean>}
     */
    updateConversionRankSettings(
        payload: AutoUpdateConversionRankUpdatePayload
    ): Observable<any> {
        return this.apiService.putDataAndExtractData(
            `/v1/staff/conversion/update-automatic-update-rank-settings`,
            payload
        );
    }

    /**
     * Update status for conversion rank settings via Gurkha API
     * @param {any} payload - data for updating status the conversion rank settings
     * @returns {Observable<boolean>}
     */
    updateStatusConversionRankSettings(
        payload: any
    ): Observable<any> {
        return this.apiService.putDataAndExtractData(
            `/v1/staff/conversion/automatic-update-conversion-rank-settings/update-status`,
            payload
        );
    }

    /**
     * Create campaign IDs parameter
     * @param {string} campaignIDs - the campaign IDs
     * @param {string[]} parameters - the collected parameters
     */
    createCampaignIdsParameter(
        campaignIds: number[],
        parameters: string[]
    ): void {
        let formattedCampaignIds = '';
        if (campaignIds && campaignIds.length > 0) {
            formattedCampaignIds += campaignIds.join(apiParamValueSeparator);
        }
        if (formattedCampaignIds.length > 0) {
            parameters.push(`campaignIds=${formattedCampaignIds}`);
        }
    }

    /**
     * Returns encoded string.
     * @param {string} str - the string to encode
     * @return encoded string
     */
    encodeURIComponent(str: string): string {
        return encodeURIComponent(str).replace(/[- _.!~*'()]/g, (c) => {
            return '%' + c.charCodeAt(0).toString(16);
        });
    }

    /**
     * Returns date parameter.
     * @param {string} date - the raw date parameter
     * @param {string} zoneID - zoneID of the country
     * @param {number} numberOfDays - number of days need to be added.
     * @return encoded date with zoneID
     */
    createDateParameter(date: string, zoneId: string, numberOfDays: number = 0): string {
        const dateTime = this.momentService.addDays(date, zoneId, numberOfDays);
        return this.encodeURIComponent(dateTime.format());
    }

    /**
     * Create publisher IDs parameter
     * @param {string} publisherIds - the publisher IDs
     * @param {string[]} parameters - the collected parameters
     */
    createPublisherIdsParameter(
        publisherIds: number[],
        parameters: string[]
    ): void {
        let formattedPublisherIds = '';
        if (publisherIds && publisherIds.length > 0) {
            formattedPublisherIds += publisherIds.join(apiParamValueSeparator);
        }
        if (formattedPublisherIds.length > 0) {
            parameters.push(`publisherIds=${formattedPublisherIds}`);
        }
    }

    /**
     * Calculate rank settings
     */
    calculateRankSetting(): Observable<any> {
        return this.apiService.putDataAndGetResponseStatus( '/v1/staff/conversion/automatic-update-rank-setting/calculate', '' );
    }
}
