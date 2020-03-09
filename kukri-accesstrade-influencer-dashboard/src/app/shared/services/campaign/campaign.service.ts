import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { env } from '../../../../environments/environment';
import { apiRequestHeader, localStorageName } from '../../constants';
import { ApiService } from '../common/api.service';
import { ProductDetails } from '../../models/product-details.model';

@Injectable()
export class CampaignService {

    constructor( private apiService: ApiService ) { }

    applyCampaigns( siteId: number, campaignIds: number[] ): Observable<boolean> {
        return this.apiService.postDataAndExtractResult( `/v1/campaigns/affiliate`,
            {
                "siteId": siteId,
                "campaignIds": campaignIds
            }
        );
    }
}
