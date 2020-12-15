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
        const affiliationMassRestriction = this.createAffiliationMassRestriction( conditions );
        return this.apiService.postDataAndExtractData( '/v1/staff/affiliations/mass-restriction', affiliationMassRestriction );
    }

    createAffiliationMassRestriction( conditions: AffiliationMassRestrictionConditions ): AffiliationMassRestriction {
        return new AffiliationMassRestriction(
            conditions.countryCode, this.convertToNumber( conditions.campaignIds ),
            this.convertToNumber( conditions.publisherIds ), this.convertToNumber( conditions.siteIds ),
            conditions.restrictionType, conditions.includeCampaignIds );
    }
    
    convertToNumber( ids: string ): number[] {
        if ( !ids || ids.length == 0 ) {
            return [];
        }
        return ids.split( "\n" ).map( id => Number( id ) );
    }
}