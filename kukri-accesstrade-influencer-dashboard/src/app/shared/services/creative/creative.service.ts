import { Injectable } from '@angular/core';
import {BehaviorSubject, forkJoin, Observable, of } from 'rxjs';
import { apiParamSeparator } from '../../constants';
import { CreativeSummary, QuickLink, TextLink } from '../../models';
import { ApiService } from '../common/api.service';

@Injectable()
export class CreativeService {
    constructor(private apiService: ApiService) { }

    findCreatives(siteId: string, keyword: string, brand: string, campaignCategoryType: string, sortBy: string, sortType: string, size: number = 10): Observable<CreativeSummary[]> {
        const parameters: string[] = [];
        if (siteId) {
            parameters.push(`siteId=${siteId}`);
        }
        if (size) {
            parameters.push(`size=${size}`);
        }
        if (campaignCategoryType) {
            parameters.push(`campaignCategoryType=${campaignCategoryType}`);
        }
        if (keyword) {
            parameters.push(`keyword=${keyword}`);
        }
        if (brand) {
            parameters.push(`brand=${brand}`);
        }
        if (sortBy) {
            parameters.push(`sortBy=${sortBy}`);
        }
        if (sortType) {
            parameters.push(`sortType=${sortType}`);
        }
        return this.apiService.getData(`/v1/publishers/creatives/availableForInfluencers?${parameters.join( apiParamSeparator )}`);
    }

    listTextLinks( siteId: number, campaignId: number ): Observable<TextLink[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/creatives/text` );
    }
    
    getQuickLink( siteId: number, campaignId: number ): Observable<QuickLink> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/creatives/quicklink` );
    }
}
