import { Injectable } from "@angular/core";
import {
    apiParamSeparator,
    campaignNamePath,
    campaignPath,
    campaignReferralSettingPath,
    campaignResultIdsPath,
    campaignStatusesPath,
    campaignTypesPath
} from "../../constants/";
import { HttpResponse } from '@angular/common/http';
import { Observable, throwError } from "rxjs";
import { ApiService } from "./api.service";
import { Item } from '../../models';
import { ReferralCampaignSettingModel } from "../../models/referral/referral-campaign-setting.model";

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
     * Gets campaign result ids from Gurkha API.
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

    private createErrorResponse( errorMessage: string ): HttpResponse<any> {
        return new HttpResponse({ body: `{"errorMessage": "${errorMessage}"}` });
    }
}