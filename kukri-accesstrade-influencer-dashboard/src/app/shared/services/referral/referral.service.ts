import { ApiService } from '../common';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable()
export class ReferralService {
    constructor( private apiService: ApiService ) { }

    upsertReferral(): Observable<boolean> {
        return this.apiService.postDataAndExtractResult( '/v1/publishers/me/referral/referral-setting', '' );
    }

    findReferralCampaignId(): Observable<any> {
        return this.apiService.getData( '/v1/publishers/me/referral/referral-setting/campaign-id' );
    }

    isEnabledInfluencerReferral ( campaignId: number ): Observable<boolean> {
        return this.apiService.getData( `/v1/publishers/me/referral/referral-setting/is-enabled-influencer?campaignId=${campaignId}` );
    }
}