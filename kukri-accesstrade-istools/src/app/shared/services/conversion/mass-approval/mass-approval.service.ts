import { Injectable } from "@angular/core";
import {
    updateIdType,
    conversionConfirmationTimeType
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
        this.createMultipleIdsParameter( conditions, conversionMassApprovalUpdate );
        return this.apiService.putDataAndExtractResult( '/v1/staff/conversion/mass-approval', conversionMassApprovalUpdate );
    }

    /**
     * Create IDs parameter and set confirmation date by the given confirmation time type.
     * @param {ConversionMassApprovalConditions} conditions - criteria of the mass approval
     * @param {ConversionMassApprovalUpdate} conversionMassApprovalUpdate - the given conditions for conversion mass approval
     */
    createMultipleIdsParameter( conditions: ConversionMassApprovalConditions, conversionMassApprovalUpdate: ConversionMassApprovalUpdate): void {
        const formattedIds: string[] = conditions.ids.split( "\n" );

        if ( conditions.ids && conditions.ids.length > 0 ) {
            if ( conditions.selectedConversionIdType == updateIdType.conversionId ) {
                conversionMassApprovalUpdate.conversionIds = this.convertConversionIdsFormat(formattedIds);
                conversionMassApprovalUpdate.transactionIds = [];
            } else {
                conversionMassApprovalUpdate.transactionIds = formattedIds;
                conversionMassApprovalUpdate.conversionIds = [];
            }
        }
        if ( conversionConfirmationTimeType.custom == conditions.selectedConversionConfirmationTimeType ) {
            conversionMassApprovalUpdate.confirmationDate = conditions.selectedConfirmationDate;
        }
    }

    convertConversionIdsFormat( conversionIds: string[] ): number[] {
        return conversionIds.map( function ( i ) {
            return parseInt( i, 10 );
        } )
    }

    createConversionMassApprovalUpdate( conditions: ConversionMassApprovalConditions ): ConversionMassApprovalUpdate {
        return new ConversionMassApprovalUpdate( conditions.selectedCampaignId, conditions.selectedCampaignName, conditions.selectedConversionStatus, conditions.selectedConversionConfirmationTimeType );
    }

}