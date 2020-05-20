import { ApiService } from '../common';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable()
export class ReferralService {
    constructor( private apiService: ApiService ) { }

    upsertReferral(): Observable<boolean> {
        return this.apiService.putDataAndExtractResult( '/v1/publishers/me/referral/create-referral-setting', '' );
    }
}