import { Injectable } from "@angular/core";
import { campaignPath, apiParamSeparator } from "../../constants/";
import { Observable } from "rxjs/Observable";
import { ApiService } from "./api.service";

/**
 * Created by Anthony Ferreras.
 */
@Injectable()
export class CampaignService {
    campaignPath = campaignPath;
    constructor(private apiService: ApiService){}

    /**
     * Get campaigns from Gurkha API
     * @returns {Observable<any>}
     */
    getCampaigns( inputCondition: string ): Observable<any> {
        let parameters: string[] = [
            `searchKeyword=${inputCondition}`];
        return this.apiService.getData( campaignPath + `?${parameters.join( apiParamSeparator )}` );
    }
}