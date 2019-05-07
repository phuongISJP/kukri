import { Injectable } from "@angular/core";
import {
    apiParamSeparator,
    campaignNamePath,
    campaignPath,
    campaignStatusesPath,
    campaignTypesPath
} from "../../constants/";
import { Response, ResponseOptions } from "@angular/http";
import { Observable } from "rxjs/Observable";
import { ApiService } from "./api.service";
import { Item } from '../../models';

/**
 * Created by Anthony Ferreras.
 */
@Injectable()
export class CampaignService {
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

    /**
     * Gets campaign name from Gurkha API.
     */
    getCampaignName( campaignId: number ): Observable<string> {
        if ( !campaignId || isNaN( campaignId ) ) {
            return Observable.throw( this.getErrorResponse( "Campaign Id is not a number!" ) );
        }
        return this.apiService.getPlainText( `${campaignNamePath}/${campaignId}` );
    }

    /**
     * Get campaign types from Gurkha API
     * @returns {Observable<Item[]>}
     */
    getCampaignTypes(): Observable<Item[]> {
        return this.apiService.getData( campaignTypesPath );
    }

    /**
     * Get campaign statuses from Gurkha API
     * @returns {Observable<Item[]>}
     */
    getCampaignStatuses(): Observable<Item[]> {
        return this.apiService.getData( campaignStatusesPath );
    }

    private getErrorResponse( errorMessage: string ): Response {
        let responseOptions: ResponseOptions = new ResponseOptions();
        responseOptions.body = `{"errorMessage": "${errorMessage}"}`;
        return new Response( responseOptions )
    }
}