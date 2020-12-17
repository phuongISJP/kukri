import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "../common";
import {
    AffiliationMassRestrictionConditions,
    AffiliationMassRestriction
} from '../../models';
import {
    HttpResponse
} from '@angular/common/http';

/**
 * Created by TINH NT.
 */
@Injectable()
export class AffiliationMassRestrictionService {
    constructor( private apiService: ApiService ) { }

    /**
     * Affiliation mass restriction via Gurkha API
     * @returns {Observable<AffiliationMassRestrictionResponse>}
     */
    insertAffiliationMassRestriction( conditions: AffiliationMassRestrictionConditions): Observable<any> {
        const affiliationMassRestriction = new AffiliationMassRestriction(
            conditions.countryCode, this.convertToNumber( conditions.campaignIds ),
            this.convertToNumber( conditions.publisherIds ), this.convertToNumber( conditions.siteIds ),
            conditions.restrictionType, conditions.includeCampaignIdsFlag );
        return this.apiService.postDataAndExtractData( '/v1/staff/affiliations/mass-restriction', affiliationMassRestriction );
    }

    convertToNumber( ids: string ): number[] {
        if ( ids == '' ) {
            return [];
        }
        return ids.split( "\n" ).map( id => Number( id ) );
    }
}