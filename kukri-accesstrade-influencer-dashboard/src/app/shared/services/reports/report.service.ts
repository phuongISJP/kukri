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
        const parameters: string[] = [
            `siteId=${siteId}`,
            `limit=${conditions.limit}`,
            `offset=${conditions.offset}`];
        if ( conditions.fromDate ) {
            parameters.push( `fromDate=${this.createDateParameterForDays( conditions.fromDate, zoneId )}` );
        }
        if ( conditions.toDate ) {
            parameters.push( `fromDate=${this.createDateParameterForDays( conditions.toDate, zoneId, 1 )}` );
        }

        return this.apiService.getData(`/v1/publishers/me/reports/conversion/grouped-by-transaction?${parameters.join( apiParamSeparator )}`);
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