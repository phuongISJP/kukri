import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';

import { ApiService } from './common';
import { CheckboxNamesPipe, ItemValuesPipe } from '../pipes';
import { Campaign, ItemGroup, Checkbox } from '../models';

@Injectable()
export class CampaignService {
    constructor( 
            private http: Http, 
            private apiService: ApiService, 
            private checkboxNamesPipe: CheckboxNamesPipe,
            private itemValuesPipe: ItemValuesPipe) { }

    listAppliedCampaigns(siteId: number): Observable<Campaign[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/applied` );
    }
    
    listAffiliatedCampaigns(siteId: number): Observable<Campaign[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/affiliated` );
    }
    
    searchCampaigns(
            siteId: number, 
            keyword: string, 
            categories: ItemGroup[], 
            campaignTypes: Checkbox[], 
            affiliationStatuses: Checkbox[]): Observable<any> {

        let category: string = this.itemValuesPipe.transform(categories, '|');
        let type: string = this.checkboxNamesPipe.transform(campaignTypes, '|');
        let affiliationStatus: string = this.checkboxNamesPipe.transform(affiliationStatuses, '|');
        let queryString: string = `siteId=${siteId}&keyword=${keyword}&category=${category}&type=${type}&affiliationStatus=${affiliationStatus}`;
                
        return this.apiService.getData( `/v1/campaigns?${queryString}`);
    }
}