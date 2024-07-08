import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { ApiService } from "./api.service";
import { ProductFeed } from '../../models';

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

    /**
     * Inserts a product feed.
     *
     * @param {number} campaignId
     *          the ID of the given campaign
     * @param {string} name
     *          the given name
     * @param {string} description
     *          the given description
     * @param {string} fileName
     *          the given file name
     * @return void
     */
    insertProductFeed(campaignId: number, name: string, description: string, fileName: string): Observable<number> {
        return this.apiService.postDataAndExtractResult(`/v1/staff/creative/product-feed`, { campaignId, name, description, fileName });
    }

    /**
     * Updates a product feed.
     *
     * @param {ProductFeed} productFeed
     *          the given product feed details
     * @param  campaignId
     *          ID of the given campaign
     * @return void
     */
    updateProductFeed(productFeed: ProductFeed, campaignId: number): Observable<any> {
        return this.apiService.putDataAndGetResponseStatus(`/v1/staff/creative/product-feed`, { creativeId: productFeed.creativeId, name: productFeed.name, description: productFeed.description, fileName: productFeed.fileName, campaignId: campaignId, creativeStatus: productFeed.status });
    }

    /**
     * Gets the product feed from Gurkha API.
     * @param {number} campaignId
     *          the ID of the given campaign
     * @returns {Observable<ProductFeed[]>}
     */
    getProductFeeds(campaignId: number): Observable<ProductFeed[]> {
        return this.apiService.getData(`/v1/staff/creative/product-feed/${campaignId}`);
    }

    /**
     * Gets the product feed from Gurkha API.
     * @param {number} campaignId
     *          the ID of the given campaign
     * @returns {Observable<ProductFeed[]>}
     */
    getProductFeedFileNames(campaignId: number): Observable<string[]> {
        return this.apiService.getData(`/v1/staff/creative/product-feed/files-name/${campaignId}`);
    }

    /**
     * Updates a creative status.
     *
     * @param {number[]} creativeIds
     *          the given creative IDs
     * @param {number} campaignId
     *          the given campaign ID
     * @param {string} creativeStatus
     *           the given creative status
     * @return void
     */
    updateCreativeStatus(creativeIds: number[], campaignId: number, creativeStatus: string): Observable<any> {
        return this.apiService.putDataAndGetResponseStatus(`/v1/staff/creative/update-status`,
            { creativeIds, campaignId, creativeStatus });
    }
}
