import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService, LocalizationService, MomentService } from '../common';
import { ConversionReportConditions, RewardReport } from '../../models';
import { apiParamSeparator } from '../../constants';

@Injectable()
export class ReportService {
    
    constructor(
            private apiService: ApiService,
            private localizationService: LocalizationService,
            private momentService: MomentService) { }
    
    getConversionGroupedByTransactionReport( siteId: number, conditions: ConversionReportConditions, zoneId: string): Observable<RewardReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=` + this.createDateParameterForMonths( conditions.fromDate, zoneId ),
            `toDate=` + this.createDateParameterForMonths( conditions.toDate, zoneId, 1 ),
            `limit=${conditions.limit}`,
            `offset=${conditions.offset}`];

        return this.apiService.getData(`/v1/publishers/me/reports/conversion/grouped-by-transaction?${parameters.join( apiParamSeparator )}`)
    }
    
    /**
     * Returns date parameter for month.
     * @param {string} date - the raw date.
     * @param {string} zoneId of publisher's country.
     * @param {number} numberOfMonths - number of months need to be added.
     * @return encoded date with timezone
     */
    createDateParameterForMonths( date: string, zoneId: string, numberOfMonths: number = 0 ) {
        const dateTime = this.momentService.addMonthsWithTimezone( date, zoneId, numberOfMonths );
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