import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "./api.service";

/**
 * Created by Tetusya Mizutani.
 */
@Injectable()
export class CreativeService {
    constructor(private apiService: ApiService){}

    /**
     * Gets the enabled product feed creative ID from Gurkha API.
     * @param {number} campaignId
     *          the ID of the given campaign
     * @returns {Observable<number>}
     */
    getEnabledProductFeedCreativeId( campaignId: number ) : Observable<number> {
        return this.apiService.getData( `/v1/staff/creative/product-feed/id/${campaignId}` );
    }
}