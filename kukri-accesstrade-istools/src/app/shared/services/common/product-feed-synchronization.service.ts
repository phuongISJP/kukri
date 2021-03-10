import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "./api.service";
import { ProductFeedSynchronizationRequest, CustomError } from '../../models';

/**
 * Created by Pachpind Mayur.
 */
@Injectable()
export class ProductFeedSynchronizationService {
    constructor(private apiService: ApiService){}

    /**
     * Sync product feed from Gurkha API.
     * @param {number} campaignId
     *          the ID of the given campaign
     * @returns {Observable<any>}
     */
    synchronizeProductFeed( campaignId: number ): Observable<number> {
        let request: ProductFeedSynchronizationRequest = new ProductFeedSynchronizationRequest( campaignId );
        return this.apiService.postDataAndExtractResult( '/v1/staff/product-feed-synchronization', request)
    }
}