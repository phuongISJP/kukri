import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';

import { ApiService } from './common';
import { Campaign, TextLink } from '../models';

@Injectable()
export class CampaignService {
    constructor( private http: Http, private apiService: ApiService ) { }

    listAppliedCampaigns( siteId: number ): Observable<Campaign[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/applied` );
    }

    listAffiliatedCampaigns( siteId: number ): Observable<Campaign[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/affiliated` );
    }

    listRejectedCampaigns( siteId: number ): Observable<Campaign[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/rejected` );
    }

    listUnaffiliatedCampaigns( siteId: number ): Observable<any> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/unaffiliated?limit=1000&page=1` );
    }

    applyCampaigns( siteId: number, campaignIds: number[] ): Observable<boolean> {
        return this.apiService.postDataAndExtractResult( `/v1/campaigns/affiliate`,
            {
                "siteId": siteId,
                "campaignIds": campaignIds
            }
        );
    }

    getCampaignDetails( siteId: number, campaignId: number ): Observable<Campaign> {
        return this.apiService.getData( `/v1/campaigns/${campaignId}?siteId=${siteId}` );
    }
    
    listTextLinks( siteId: number, campaignId: number ): Observable<TextLink[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/creatives/text` );
    }
}