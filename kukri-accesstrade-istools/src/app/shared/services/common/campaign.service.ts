import { Injectable } from '@angular/core';
import {
    apiParamSeparator,
    brandBiddingDetectionSettingPath,
    campaignBudgetPath,
    campaignInfluencersIntegrationSettingPath,
    campaignNameAndCountryCodePath,
    campaignNamePath,
    campaignPath,
    campaignReferralSettingPath,
    campaignResultIdsPath,
    campaignStatusesPath,
    campaignTypesPath,
    updateInfluencersIntegrationSettingPath,
    upsertBrandBiddingDetectionSettingPath,
    upsertCampaignReferralSettingPath,
    upsertFeaturedCampaignsPath
} from '../../constants/';
import { HttpResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { ApiService } from './api.service';
import {
    BrandBiddingSettingsDetails,
    CampaignBudget,
    CampaignBudgetCreationRequest,
    CampaignNameAndCountryCode,
    Item,
    ReferralCampaignSettingModel,
    SettingsDetails
} from '../../models';

/**
 * Created by Anthony Ferreras.
 */
@Injectable()
export class CampaignService {
    constructor(private apiService: ApiService){}

    /**
     * Get campaigns from Gurkha API.
     * @returns {Observable<any>}
     */
    getCampaigns( inputCondition: string, countryCode: string ): Observable<any> {
        let parameters: string[] = [
            `searchKeyword=${inputCondition}`];
        if ( countryCode ) {
            parameters.push( `countryCode=${countryCode}` );
        }
        return this.apiService.getData( campaignPath + `?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * Gets campaign name from Gurkha API.
     */
    getCampaignName( campaignId: number ): Observable<string> {
        if ( !campaignId || isNaN( campaignId ) ) {
            return throwError( this.createErrorResponse( "Campaign Id is not a number!" ) );
        }
        return this.apiService.getPlainText( `${campaignNamePath}/${campaignId}` );
    }

    /**
     * Gets campaign name and country code from Gurkha API.
     */
    getCampaignNameAndCountryCode( campaignId: number ): Observable<CampaignNameAndCountryCode> {
        return this.apiService.getData( `${campaignNameAndCountryCodePath}/${campaignId}` );
    }

    /**
     * Gets campaign result IDs from Gurkha API.
     */
    getResultIds( campaignId: number ) {
        if ( !campaignId || isNaN( campaignId ) ) {
            return throwError( this.createErrorResponse( "Campaign Id is not a number!" ) );
        }
        return this.apiService.getData( `${campaignResultIdsPath}/${campaignId}` );
    }

    /**
     * Get campaign referral setting by country code.
     * @param {string} countryCode
     *          given country code
     * @returns {Observable<ReferralCampaignSettingModel>}
     *          campaign referral setting by country code
     */
    getCampaignReferralSetting( countryCode: string ): Observable<ReferralCampaignSettingModel> {
        if ( !countryCode ) {
            return throwError( this.createErrorResponse( "Country code is not set" ) );
        }
        return this.apiService.getData( `${campaignReferralSettingPath}/${countryCode}` );
    }

    /**
     * Upsert campaign referral setting.
     * @param {ReferralCampaignSettingModel} campaignReferralSetting
     *          campaign referral setting data
     * @param {string} campaignName
     *          given campaign name
     */
    upsertCampaignReferralSetting( campaignReferralSetting: ReferralCampaignSettingModel, campaignName: string ): Observable<boolean> {
        return this.apiService.putDataAndExtractResult( upsertCampaignReferralSettingPath, { campaignName : campaignName, referralSetting: campaignReferralSetting } );
    }

    /**
     * Get campaign types from Gurkha API
     * @returns {Observable<Item[]>}
     */
    getCampaignTypes(): Observable<Item[]> {
        return this.apiService.getData( campaignTypesPath );
    }

    /**
     * Get campaign statuses from Gurkha API
     * @returns {Observable<Item[]>}
     */
    getCampaignStatuses(): Observable<Item[]> {
        return this.apiService.getData( campaignStatusesPath );
    }

    /**
     * Gets the campaign influencers integration setting from Gurkha API.
     * @param {number} campaignId
     *          the ID of the given campaign
     * @returns {Observable<SettingsDetails>}
     */
    getInfluencersIntegrationSetting( campaignId: number ) : Observable<SettingsDetails> {
        return this.apiService.getData( `${campaignInfluencersIntegrationSettingPath}/${campaignId}` );
    }

    /**
     * Updates the campaign influencers integration setting.
     * @param campaignId
     *          the ID of the given campaign
     * @param brandName
     *          the given brand name
     * @param state
     *          the given state
     * @param callToActionButtonName
     *          the given call-to-action button name
     * @param format
     *          campaign description format
     * @param campaignDescription
     *          description of campaign
     * @returns the number of updated count
     */
    updateInfluencersIntegrationSetting( campaignId: number, brandName: string, state: number, callToActionButtonName: string,
            format: string, campaignDescription: string ) : Observable<any> {
        return this.apiService.putDataAndExtractResult( updateInfluencersIntegrationSettingPath, 
                { campaignId: campaignId, brandName: brandName, state: state, callToActionButtonName: callToActionButtonName,
                    format: format, campaignDescription: campaignDescription } );
    }

    /**
     * Gets the brand bidding detection setting detail from Gurkha API.
     * @param {number} campaignId
     *          the ID of the given campaign
     * @returns {Observable<BrandBiddingSettingsDetails>}
     */
    getBrandBiddingDetectionSettingDetail( campaignId: number): Observable<BrandBiddingSettingsDetails> {
        return this.apiService.getData( `${brandBiddingDetectionSettingPath}/${campaignId}` );
    }

    /**
     * Upsert brand bidding detection setting.
     * @param {number} campaignId
     *          the ID of the given campaign
     * @param {string[]} keywords
     *          the keywords of the given campaign
     * @param {string} detectionStatus
     *          the detection status of the given campaign
     * @return the number of upsert count
     */
    upsertBrandBiddingDetectionSettingDetail( campaignId: number, keywords: string[], cities: string[], detectionStatus: boolean, devices: string[], frequency: string): Observable<any> {
        return this.apiService.putDataAndExtractResult( upsertBrandBiddingDetectionSettingPath,
                { campaignId: campaignId, keywords: keywords, cities: cities, detectionStatus: detectionStatus, devices: devices, frequency: frequency });
    }

    /**
     * Creates new campaign budget via Gurkha API.
     * @param {number} campaignId
     *          the ID of the given campaign
     * @param {CampaignBudget} campaignBudget
     *          the budget of the given campaign
     * @return {Observable<any>} the number of inserted count
     */
    insertCampaignBudget( campaignId: number, campaignBudget: CampaignBudget ): Observable<any> {
        const request: CampaignBudgetCreationRequest = new CampaignBudgetCreationRequest(
                campaignId, campaignBudget.name, campaignBudget.month, campaignBudget.type,
                campaignBudget.cap, campaignBudget.status, campaignBudget.emailSenderLimit );
        return this.apiService.postDataAndExtractDataWithStatus( campaignBudgetPath, request );
    }

    /**
     * Updates a campaign budget via Gurkha API.
     * @param {number} campaignId
     *          the ID of the given campaign
     * @param {CampaignBudget} campaignBudget
     *          the budget of the given campaign
     * @return {Observable<any>} the ID of new campaign budget
     */
    updateCampaignBudget( campaignId: number, campaignBudget: CampaignBudget ): Observable<any> {
        return this.apiService.putDataAndExtractDataWithStatus( campaignBudgetPath, 
            { id: campaignBudget.id, campaignId: campaignId, budgetName: campaignBudget.name,
                month: campaignBudget.month, type: campaignBudget.type, cap: campaignBudget.cap,
                status: campaignBudget.status, emailSenderLimit: campaignBudget.emailSenderLimit } );
    }

    /**
     * Gets a campaign budget from Gurkha API.
     * @param budgetId
     *          the ID of given campain budget
     * @return {Observable<CampaignBudget>} by budget ID
     */
    getCampaignBudget( budgetId: number ): Observable<CampaignBudget> {
        return this.apiService.getData( `${campaignBudgetPath}/${budgetId}` );
    }

    /**
     * Gets the campaign budgets by parameters from Gurkha API.
     * @param campaignId
     *          the ID of given campain
     * @param fromMonth
     *          the given from month
     * @param toMonth
     *          the given to month
     * @return {Observable<CampaignBudget[]>} by parameters
     */
    getCampaignBudgets( campaignId: number, fromMonth: string, toMonth: string ): Observable<CampaignBudget[]> {
        const parameters: string[] = [
            `campaignId=${campaignId}`,
            `fromTargetMonth=` + this.encodeURIComponent( fromMonth ),
            `toTargetMonth=` + this.encodeURIComponent( toMonth )
        ];
        return this.apiService.getData( `${campaignBudgetPath}?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * Deletes a campaign budget with Gurkha API.
     * @param budgetId
     *          the ID of given campaign budget
     * @return {Observable<boolean>}
     */
    deleteCampaignBudget( budgetId: number ): Observable<boolean> {
        return this.apiService.deleteData( `${campaignBudgetPath}/${budgetId}` );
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
     * Gets the featured campaigns by country code from Gurkha API.
     * @param countryCode
     *          the given country code
     * @return the featured campaigns by country code
     */
    getFeaturedCampaigns( countryCode: string ): Observable<Item[]> {
        return this.apiService.getData( `/v1/staff/campaigns/featured-campaigns?countryCode=${countryCode}` );
    }

    /**
     * Upserts the featured campaigns.
     * @param campaignIds
     *          the IDs of given campaign
     */
    upsertFeaturedCampaigns( campaignIds: number[], countryCode: string ): Observable<any> {
        return this.apiService.putDataAndExtractResult( upsertFeaturedCampaignsPath, { campaignIds: campaignIds, countryCode: countryCode } );
    }

    /**
     * Insert click data by given file.
     * @param uploadFile
     *         the given file
     * @return the result of the request
     */
    addClicks( uploadFile: File): Observable<any> {
        const formData = new FormData();
        formData.append('file', uploadFile);
        return this.apiService.putDataDragDrop('/v1/staff/campaigns/clicks', formData);
    }

    private createErrorResponse( errorMessage: string ): HttpResponse<any> {
        return new HttpResponse({ body: `{"errorMessage": "${errorMessage}"}` });
    }
}
