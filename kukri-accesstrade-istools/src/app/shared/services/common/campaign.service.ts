import { Injectable } from "@angular/core";
import {
    apiParamSeparator,
    campaignInfluencersIntegrationSettingPath,
    campaignNamePath,
    campaignPath,
    campaignReferralSettingPath,
    campaignResultIdsPath,
    campaignStatusesPath,
    campaignTypesPath,
    updateInfluencersIntegrationSettingPath,
    upsertCampaignReferralSettingPath,
    brandBiddingSettingPath,
    upsertBrandBiddingSettingPath
} from "../../constants/";
import { HttpResponse } from '@angular/common/http';
import { Observable, throwError } from "rxjs";
import { ApiService } from "./api.service";
import {
    Item,
    ReferralCampaignSettingModel,
    BrandBiddingSettingsDetails,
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
     * @returns the number of updated count
     */
    updateInfluencersIntegrationSetting( campaignId: number, brandName: string, state: number ) : Observable<any> {
        return this.apiService.putDataAndExtractResult( updateInfluencersIntegrationSettingPath, 
                { campaignId: campaignId, brandName: brandName, state: state } );
    }

    /**
     * Gets the brand bidding setting detail from Gurkha API.
     * @param {number} campaignId
     *          the ID of the given campaign
     * @returns {Observable<BrandBiddingSettingsDetails>}
     */
    getBrandBiddingSettingDetail( campaignId: number): Observable<BrandBiddingSettingsDetails> {
        return this.apiService.getData( `${brandBiddingSettingPath}/${campaignId}` );
    }

    /**
     * Upsert brand bidding setting.
     * @param {BrandBiddingSettingsDetails}
     *          the given brandBiddingSettingDetail
     * @return the number of upsert count
     */
    upsertBrandBiddingSettingDetail( campaignId: number, keywords: string[], detectionStatus: string): Observable<any> {
        return this.apiService.putDataAndExtractResult( upsertBrandBiddingSettingPath,
                { campaignId: campaignId, keywords: keywords, detectionStatus: detectionStatus });
    }

    private createErrorResponse( errorMessage: string ): HttpResponse<any> {
        return new HttpResponse({ body: `{"errorMessage": "${errorMessage}"}` });
    }
}