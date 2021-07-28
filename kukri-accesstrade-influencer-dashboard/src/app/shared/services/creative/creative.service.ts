import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { apiParamSeparator } from '../../constants';
import { CreativeSummary } from '../../models';
import { ApiService } from '../common/api.service';

@Injectable()
export class CreativeService {

    constructor(private apiService: ApiService) { }

    findCreatives(keyword: string, brand: string, campaignCategoryType: string, size: number = 10): Observable<CreativeSummary[]> {
        const parameters: string[] = [];
        if(size){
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
        return this.apiService.getData(`/v1/publishers/creatives/availableForInfluencers?${parameters.join( apiParamSeparator )}`);
    }
}
