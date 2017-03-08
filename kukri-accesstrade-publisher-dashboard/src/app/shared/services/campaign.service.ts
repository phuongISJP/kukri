import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';

import { ApiService } from './common';
import { Campaign } from '../models';

@Injectable()
export class CampaignService {
    constructor( private http: Http, private apiService: ApiService ) { }

    listAppliedCampaigns(siteId: number): Observable<Campaign[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/applied` );
    }
    
    listAffiliatedCampaigns(siteId: number): Observable<Campaign[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/affiliated` );
    }
    
    getCampaignDetails(siteId: number, campaignId: number): Observable<Campaign> {
        return this.apiService.getData( `/v1/campaigns/${campaignId}?siteId=${siteId}` );
    }
}