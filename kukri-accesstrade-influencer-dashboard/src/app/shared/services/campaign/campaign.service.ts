import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';
import { apiParamSeparator, } from '../../constants';
import { ApiService } from '../common/api.service';
import {ALL, Campaign, CampaignsByBrand} from '../../models';

@Injectable()
export class CampaignService {

    constructor( private apiService: ApiService ) { }
    campaignsByBrand: BehaviorSubject<CampaignsByBrand[]> = new BehaviorSubject([]);
    campaignsByBrand$ = this.campaignsByBrand.asObservable();
    applyCampaigns( siteId: string, campaignIds: number[] ): Observable<boolean> {
        return this.apiService.postDataAndExtractResult( `/v1/campaigns/affiliate`,
            {
                "siteId": siteId,
                "campaignIds": campaignIds
            }
        );
    }

    getCampaignsAvailableForInfluencer(siteId: string): Observable<any> {
        return this.apiService.getData(`/v1/publishers/me/campaigns/availableForInfluencers/${siteId}`);
    }

    getProductCategories(brand: string, campaignCategoryType: string): Observable<any> {
        const parameters: string[] = [];
        if (brand != ALL) {
            parameters.push(`brand=${brand}`);
        }
        if (campaignCategoryType) {
            parameters.push(`campaignCategoryType=${campaignCategoryType}`);
        }
        return this.apiService.getData(`/v1/campaigns/productCategories?${parameters.join( apiParamSeparator )}`);
    }

    getCampaignDetails( siteId: number, campaignId: number ): Observable<Campaign> {
        return this.apiService.getData( `/v1/campaigns/${campaignId}?siteId=${siteId}`);
    }

    isAffiliated( campaignId: number, siteId: number ): Observable<boolean> {
        return this.apiService.getData( `/v1/publishers/me/campaigns/${campaignId}/sites/${siteId}/is-affiliated` );
    }

    getInfluencerCampaignDescription( campaignId: number ): Observable<string> {
        return this.apiService.getPlainText( `/v1/campaigns/influencer-description/${campaignId}`);
    }
}
