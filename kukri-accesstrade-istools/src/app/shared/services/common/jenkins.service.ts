import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "./api.service";
import { JenkinsJobRequest, CustomError } from '../../models';

/**
 * Created by Pachpind Mayur.
 */
@Injectable()
export class JenkinsService {
    constructor(private apiService: ApiService){}

    /**
     * Build Jenkins job from Gurkha API.
     * @param {number} campaignId
     *          the ID of the given campaign
     * @returns {Observable<any>}
     */
    buildJenkinsJob( campaignId: number ): Observable<number> {
        let request: JenkinsJobRequest = new JenkinsJobRequest( 'Product Feed Elasticsearch Sync Scheduler', 'TARGET_CAMPAIGN_IDS=' + campaignId );
        return this.apiService.postDataAndExtractResult( '/v1/staff/jenkins/build', request)
    }
}