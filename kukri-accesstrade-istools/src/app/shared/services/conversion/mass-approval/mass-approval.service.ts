import { Injectable } from "@angular/core";
import {
    updateIdType
} from "../../../constants/";
import { Observable } from "rxjs";
import { ApiService } from "../../common";
import { ConversionMassApprovalConditions, ConversionMassApprovalUpdate } from '../../../models';
/**
 * Created by Dahuin Choi.
 */
@Injectable()
export class MassApprovalService {
    constructor( private apiService: ApiService ) { }

    /**
     * Update conversions status via Gurkha API
     * @returns {Observable<boolean>}
     */
    updateConversionStatus( conditions: ConversionMassApprovalConditions ): Observable<boolean> {
        let conversionMassApprovalUpdate = this.createConversionMassApprovalUpdate( conditions );
        this.createMultipleIdsParameter( conditions.selectedConversionIdType, conditions.ids, conversionMassApprovalUpdate );
        return this.apiService.putDataAndExtractResult( '/v1/staff/conversion/mass-approval', conversionMassApprovalUpdate );
    }

    /**
     * Create IDs parameter.
     * @param {string} idType - conversion id type or transaction id type
     * @param {string} ids - the ids
     * @param {ConversionMassApprovalUpdate} conversionMassApprovalUpdate - the given conditions for conversion mass approval
     */
    createMultipleIdsParameter( idType: string, ids: string, conversionMassApprovalUpdate: ConversionMassApprovalUpdate): void {
        const formattedIds: string[] = ids.split( "\n" );

        if ( ids && ids.length > 0 ) {
            if ( idType == updateIdType.conversionId ) {
                conversionMassApprovalUpdate.conversionIds = this.convertConversionIdsFormat(formattedIds);
                conversionMassApprovalUpdate.transactionIds = [];
                console.log( "conversionIds : ", conversionMassApprovalUpdate.conversionIds );
            } else {
                conversionMassApprovalUpdate.transactionIds = formattedIds;
                conversionMassApprovalUpdate.conversionIds = [];
            }
        }
    }

    convertConversionIdsFormat( conversionIds: string[] ): number[] {
        return conversionIds.map( function ( i ) {
            return parseInt( i, 10 );
        } )
    }

    createConversionMassApprovalUpdate( conditions: ConversionMassApprovalConditions ): ConversionMassApprovalUpdate {
        return new ConversionMassApprovalUpdate( conditions.selectedCampaignId, conditions.selectedCampaignName, conditions.selectedConversionStatus, conditions.selectedConfirmationDate );
    }

}