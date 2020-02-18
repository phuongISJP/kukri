import { Injectable } from "@angular/core";
import {
    apiParamSeparator,
    apiParamValueSeparator,
    conversionIdType
} from "../../constants/";
import { Observable } from "rxjs";
import { ApiService } from "./api.service";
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
            `campaignId=${conditions.selectedCampaignId}`,
            `campaignName=${conditions.selectedCampaignName}`,
            `status=${conditions.selectedConversionStatus}`,
            `confirmationDate=${conditions.selectedConfirmationDate}`];
        this.createIdsParameter(conditions.selectedConversionIdType, conditions.ids, parameters);
        return this.apiService.getData(`/v1/staff/conversion/mass-approval-to-sqs?${parameters.join(apiParamSeparator)}`);
    }

    /**
     * Create IDs parameter.
     * @param {string} idType - conversion id type or transaction id type
     * @param {string} ids - the ids 
     * @param {string[]} parameters - the collected parameters
     */
    createIdsParameter(idType: string, ids: string, parameters: string[]): void {
        let formattedIds: string = ids.replace(/\n/gi, apiParamValueSeparator);
        if (ids && ids.length > 0) {
            if (idType == conversionIdType.conversionId) {
                parameters.push(`conversionIds=${formattedIds}`);
                parameters.push('transactionIds=');
            } else {
                parameters.push(`transactionIds=${formattedIds}`);
                parameters.push('conversionIds=');
            }
        }
    }
}