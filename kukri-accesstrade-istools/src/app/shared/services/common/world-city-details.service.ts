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
    brandBiddingDetectionSettingPath,
    upsertBrandBiddingDetectionSettingPath
} from "../../constants/";
import { HttpResponse } from '@angular/common/http';
import { Observable, throwError } from "rxjs";
import { ApiService } from "./api.service";
import {
    Item,
    ReferralCampaignSettingModel,
    BrandBiddingSettingsDetails,
    SettingsDetails,
    WorldCityDetails
} from '../../models';

/**
 * Created by Tetsuya Mizutani.
 */
@Injectable()
export class WorldCityDetailsService {
    constructor(private apiService: ApiService){}

    /**
     * Get world cities and countries from Gurkha API.
     * @returns {Observable<any>}
     */
    getWorldCitiesAndCountries( searchCity: string ): Observable<any> {
        return this.apiService.getData( '/v1/staff/world-city-details' + `?searchCity=${searchCity}` );
    }
}