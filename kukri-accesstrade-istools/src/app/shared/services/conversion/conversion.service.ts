import { Injectable } from "@angular/core";
import {
    apiParamSeparator,
    apiParamValueSeparator,
    updateIdType
} from "../../constants/";
import { Observable } from "rxjs";
import { ApiService } from "../common";
import { ConversionMassApprovalConditions } from '../../models';
/**
 * Created by Dahuin Choi.
 */
@Injectable()
export class ConversionService {
    constructor(private apiService: ApiService) { }

    /**
     * Update conversions status via Gurkha API
     * @returns {Observable<any>}
     */
    updateConversionStatus(conditions: ConversionMassApprovalConditions): Observable<any> {
        const parameters: string[] = [
            `campaignId=${ conditions.selectedCampaignId }`,
            `campaignName=${ conditions.selectedCampaignName }`,
            `status=${ conditions.selectedConversionStatus }`,
            `confirmationDate=${ conditions.selectedConfirmationDate }`];
        this.createMultipleIdsParameter(conditions.selectedConversionIdType, conditions.ids, parameters);
        return this.apiService.getData(`/v1/staff/conversion/mass-approval?${ parameters.join(apiParamSeparator) }`);
    }

    /**
     * Create IDs parameter.
     * @param {string} idType - conversion id type or transaction id type
     * @param {string} ids - the ids
     * @param {string[]} parameters - the collected parameters
     */
    createMultipleIdsParameter(idType: string, ids: string, parameters: string[]): void {
        let formattedIds: string = ids.replace(/\n/gi, apiParamValueSeparator);
        if (ids && ids.length > 0) {
            if (idType == updateIdType.conversionId) {
                parameters.push(`conversionIds=${ formattedIds }`);
                parameters.push('transactionIds=');
            } else {
                parameters.push(`transactionIds=${ formattedIds }`);
                parameters.push('conversionIds=');
            }
        }
    }
}