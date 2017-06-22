import { Injectable } from '@angular/core';
import {Http, Response} from '@angular/http';
import { Observable } from 'rxjs';

import { ApiService } from '../common';
import { CheckboxNamesPipe, ItemValuesPipe, CheckboxFilterPipe } from '../../pipes';
import { Campaign, ItemGroup, Checkbox, TextLink } from '../../models';
import { apiParamValueSeparator, apiParamSeparator } from '../../constants';

@Injectable()
export class CampaignService {
    constructor(
        private http: Http,
        private apiService: ApiService,
        private checkboxNamesPipe: CheckboxNamesPipe,
        private itemValuesPipe: ItemValuesPipe,
        private checkboxFilterPipe: CheckboxFilterPipe ) { }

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

    searchCampaigns(
        siteId: number,
        keyword: string,
        selectedCategories: ItemGroup[],
        selectedCampaignTypes: Checkbox[],
        selectedAffiliationStatuses: Checkbox[] ): Observable<any> {
        let parameters: string[] = [`siteId=${siteId}`, 'limit=1000&page=1'];

        if ( selectedCategories && selectedCategories.length > 0 ) {
            let categories: string = this.itemValuesPipe.transform( selectedCategories, apiParamValueSeparator );
            parameters.push( `categories=${categories}` );
        }

        if ( selectedCampaignTypes && selectedCampaignTypes.length > 0 ) {
            let campaignTypes: string = this.checkboxNamesPipe.transform( selectedCampaignTypes, apiParamValueSeparator );
            parameters.push( `campaignTypes=${campaignTypes}` );
        }

        if ( selectedAffiliationStatuses && selectedAffiliationStatuses.length > 0 ) {
            let affiliationStatuses: string = this.checkboxNamesPipe.transform( selectedAffiliationStatuses, apiParamValueSeparator );
            parameters.push( `affiliationStatuses=${affiliationStatuses}` );
        }

        if ( keyword && keyword.length > 0 ) {
            parameters.push( `keyword=${keyword}` );
        }

        return this.apiService.getData( `/v1/campaigns?${parameters.join( apiParamSeparator )}` );
    }

    applyCampaigns( siteId: number, campaignIds: number[] ): Observable<boolean> {
        return this.apiService.postDataAndExtractResult( `/v1/campaigns/affiliate`,
            {
                "siteId": siteId,
                "campaignIds": campaignIds
            }
        );
    }

    /**
     * Apply campaigns and get response status code;
     * @param {number} siteId
     * @param {number[]} campaignIds
     * @returns {Observable<number>}
     */
    applyCampaignsAndGetResponseStatus(siteId: number, campaignIds: number[] ): Observable<number> {
        return this.apiService.postDataAndGetResponseStatus( `/v1/campaigns/affiliate`,
            {
                "siteId": siteId,
                "campaignIds": campaignIds
            }
        );
    }

    getCampaignDetails( siteId: number, campaignId: number ): Observable<Campaign> {
        return this.apiService.getData( `/v1/campaigns/${campaignId}?siteId=${siteId}` );
    }

    getPromotedCampaigns(): Observable<Campaign[]> {
        return this.apiService.getData( `/v1/campaigns/promoted` );
    }
    
    getLatestCampaigns(): Observable<Campaign[]> {
        return this.apiService.getData( `/v1/campaigns/latest` );
    }

}