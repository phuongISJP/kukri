import { Injectable } from '@angular/core';
import { Observable, throwError, of } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { env } from '../../../../environments/environment';
import { apiParamSeparator, apiRequestHeader, localStorageName } from '../../constants';
import { ApiService } from '../common/api.service';
import { ProductDetails, Brand, ALL } from '../../models';

@Injectable()
export class CampaignService {

    constructor( private apiService: ApiService ) { }

    applyCampaigns( siteId: string, campaignIds: number[] ): Observable<boolean> {
        return this.apiService.postDataAndExtractResult( `/v1/campaigns/affiliate`,
            {
                "siteId": siteId,
                "campaignIds": campaignIds
            }
        );
    }

    getCampaignsAvailableForInfluencer(siteId: string): Observable<any> {
        return this.apiService.getData(`/v1/publishers/me/campaigns/availableForInfluencers/${siteId}`);
    }

    getProductCategories(brand: string, campaignCategoryType: string): Observable<any> {
        const parameters: string[] = [];
        if (brand != ALL) {
            parameters.push(`brand=${brand}`);
        }
        if (campaignCategoryType) {
            parameters.push(`campaignCategoryType=${campaignCategoryType}`);
        }
        return this.apiService.getData(`/v1/campaigns/productCategories?${parameters.join( apiParamSeparator )}`);
    }
}
