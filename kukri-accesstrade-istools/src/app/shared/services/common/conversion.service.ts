import { Injectable } from "@angular/core";
import {
    apiParamSeparator,
    apiParamValueSeparator
} from "../../constants/";
import { Observable } from "rxjs";
import { ApiService } from "./api.service";
import { ConversionMassApprovalConditions } from '../../models';

/**
 * Created by Dahuin Choi.
 */
@Injectable()
export class ConversionService {
    constructor(private apiService: ApiService){}

    /**
     * Update conversions status via Gurkha API
     * @returns {Observable<boolean>}
     */
     updateConversionStatus(conditions: ConversionMassApprovalConditions): Observable<boolean> {
        let parameters: string[] = [
            `campaignId=${conditions.selectedCampaignId}`,
            `campaignName=${conditions.selectedCampaignName}`,
            `status=${conditions.selectedConversionStatus}`,
            `idType=${conditions.selectedConversionIdType}`,
            `confirmationDate=${conditions.selectedConfirmationDate}`];
        this.createIdsParameter(conditions.ids, parameters);
         console.log("params: ", parameters);
         console.log("actual url: ", `/v1/staff/conversion/mass-approval-to-sqs?${parameters.join(apiParamSeparator)}`);
        return this.apiService.getData(`/v1/staff/conversion/mass-approval-to-sqs?${parameters.join(apiParamSeparator)}`);
    }


    /**
     * Create IDs parameter
     * @param {string} ids - the conversion IDs or the Transaction IDs
     * @param {string[]} parameters - the collected parameters
     */
    createIdsParameter( ids: string, parameters: string[] ): void {
        if ( ids && ids.length > 0 ) {
            let formattedIds: string = ids.replace( /\n/gi, apiParamValueSeparator );
            parameters.push( `ids=${formattedIds}` );
        }
    }
}