import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable, Subject } from 'rxjs';

import { ApiService } from '../common';
import { ItemGroup } from '../../models';

@Injectable()
export class CreativeService {
    constructor( private http: Http, private apiService: ApiService ) { }

    listCreativesSummaries( siteId: number, campaignId: number ): Observable<ItemGroup[]> {
        if ( campaignId > 0 ) {
            return this.apiService.getData( `/v1/publishers/me/campaigns/${campaignId}/creatives/summaries?siteId=${siteId}` );
        } else {
            return Observable.empty<ItemGroup[]>();
        }
    }
}