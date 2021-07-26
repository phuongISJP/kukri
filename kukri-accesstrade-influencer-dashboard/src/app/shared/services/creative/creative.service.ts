import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { apiParamSeparator } from '../../constants';
import { CreativeSummary } from '../../models';
import { ApiService } from '../common/api.service';

@Injectable()
export class CreativeService {

    constructor(private apiService: ApiService) { }

    findCreatives(keyword: string, brand: string, campaignCategoryType: string, size: number = 10): Observable<CreativeSummary[]> {
        const parameters: string[] = [
            `campaignCategoryType=${campaignCategoryType}`,
            `size=${size}`
        ];
        if (keyword) {
            parameters.push(`keyword=${keyword}`);
        }
        if (brand) {
            parameters.push(`brand=${brand}`);
        }
        return this.apiService.getData(`/v1/creatives/availableForInfluencers?${parameters.join( apiParamSeparator )}`);
    }

    findCreativesByKeyword(keyword: string): Observable<CreativeSummary[]> {
        return this.apiService.getData(`/v1/creatives/availableForInfluencers?keyword=${keyword}`);
    }
}
