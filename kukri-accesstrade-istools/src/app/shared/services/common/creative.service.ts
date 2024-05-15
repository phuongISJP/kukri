import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "./api.service";
import {ProductFeed} from '../../models';

/**
 * Created by Tetusya Mizutani.
 */
@Injectable()
export class CreativeService {
    constructor(private apiService: ApiService){}

    /**
     * Gets the product feed rules setting from Gurkha API.
     * @param {number} campaignId
     *          the ID of the given campaign
     * @returns {Observable<string[]>}
     */
    getProductFeedRulesSetting( campaignId: number ): Observable<string[]> {
        return this.apiService.getData( `/v1/staff/creative/product-feed/rules-setting/${campaignId}` );
    }

    /**
     * Upserts accept urls for product feed rules setting.
     * @param {number} campaignId
     *          the ID of the given campaign
     * @param {string[]} urls
     *          the given urls
     * @return the number of upsert count
     */
    upsertProductFeedRulesSetting( campaignId: number, urls: string[] ): Observable<any> {
        return this.apiService.putDataAndExtractResult( `/v1/staff/creative/product-feed/rules-setting`,
                { campaignId: campaignId, urls: urls, });
    }

    getProductFeeds(campaignId: number): Observable<ProductFeed[]> {
        return this.apiService.getData( `/v1/staff/creative/product-feed/${campaignId}` );
    }
}
