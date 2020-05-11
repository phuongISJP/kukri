import { Injectable } from "@angular/core";
import {
    apiParamSeparator,
    campaignNamePath,
    campaignPath,
    campaignStatusesPath,
    campaignTypesPath
} from "../../constants/";
import { HttpResponse } from '@angular/common/http';
import { Observable, throwError } from "rxjs";
import { ApiService } from "./api.service";
import { Item } from '../../models';

/**
 * Created by Anthony Ferreras.
 */
@Injectable()
export class CampaignService {
    constructor(private apiService: ApiService){}

    /**
     * Get campaigns from Gurkha API.
     * @returns {Observable<any>}
     */
    getCampaigns( inputCondition: string, countryCode: string ): Observable<any> {
        let parameters: string[] = [
            `searchKeyword=${inputCondition}`];
        if ( countryCode.length > 0 ) {
            parameters.push( `countryCode=${countryCode}` );
        }
        return this.apiService.getData( campaignPath + `?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * Gets campaign name from Gurkha API.
     */
    getCampaignName( campaignId: number ): Observable<string> {
        if ( !campaignId || isNaN( campaignId ) ) {
            return throwError( this.createErrorResponse( "Campaign Id is not a number!" ) );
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

    private createErrorResponse( errorMessage: string ): HttpResponse<any> {
        return new HttpResponse({ body: `{"errorMessage": "${errorMessage}"}` });
    }
}