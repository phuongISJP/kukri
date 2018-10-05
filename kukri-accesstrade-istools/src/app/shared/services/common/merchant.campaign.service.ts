import { Injectable } from "@angular/core";
import { campaignPath, apiParamSeparator } from "../../constants/";
import { Observable } from "rxjs/Observable";
import { ApiService } from "./api.service";

/**
 * Created by Anthony Ferreras.
 */
@Injectable()
export class MerchantCampaignService {
    campaignPath = campaignPath;
    constructor(private apiService: ApiService){}

    /**
     * Get merchant campaigns from Gurkha API
     * @returns {Observable<any>}
     */
    getMerchantCampaigns(inputCondition: string): Observable<any> {
        let parameters: string[] = [
            `searchKeyword=${inputCondition}`];
        return this.apiService.getData( campaignPath + `?${parameters.join( apiParamSeparator )}` );
    }
}