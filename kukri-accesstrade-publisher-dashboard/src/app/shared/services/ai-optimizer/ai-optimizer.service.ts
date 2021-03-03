import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
    apiParamSeparator
} from '../../constants';
import {
    AiOptimizerConditions
} from '../../models';
import { ApiService, MomentService } from '../common';

@Injectable()
export class AiOptimizerService {

    constructor(
        private apiService: ApiService,
        private momentService: MomentService  ) { }

    getWordTreeData( siteId: number, conditions: AiOptimizerConditions, zoneId: string ): Observable<any> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=` + this.createDateParameterForDays( conditions.fromDate, zoneId ),
            `toDate=` + this.createDateParameterForDays( conditions.toDate, zoneId, 1 ),
            `kpiType=` + conditions.selectedKpiBase];

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/sites/ai-optimizer?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * Returns date parameter for day.
     * @param {string} date - the raw date.
     * @param {string} zoneId of publisher's country.
     * @param {number} numberOfDays - number of days need to be added.
     * @return encoded date with timezone
     */
    createDateParameterForDays( date: string, zoneId: string, numberOfDays: number = 0 ) {
        const dateTime = this.momentService.addDaysWithTimezone( date, zoneId, numberOfDays );
        return this.encodeURIComponent( dateTime.format() );
    }

    /**
     * Returns encoded string.
     * @param {string} str - the string to encode
     * @return encoded string
     */
    encodeURIComponent( str: string ) {
        return encodeURIComponent( str ).replace( /[- _.!~*'()]/g, function ( c ) {
            return '%' + c.charCodeAt( 0 ).toString( 16 );
        } );
    }
}
