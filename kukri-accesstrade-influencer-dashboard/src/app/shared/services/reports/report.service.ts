import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService, LocalizationService, MomentService } from '../common';
import { ConversionReportConditions, RewardReport, Payment } from '../../models';
import { apiParamSeparator } from '../../constants';

@Injectable()
export class ReportService {
    
    constructor(
            private apiService: ApiService,
            private localizationService: LocalizationService,
            private momentService: MomentService) { }
    
    getConversionGroupedByTransactionReport( conditions: ConversionReportConditions, zoneId: string): Observable<RewardReport[]> {
        const parameters: string[] = [
            `limit=${conditions.limit}`,
            `offset=${conditions.offset}`];
        if ( conditions.fromDate ) {
            parameters.push( `fromDate=${this.createDateParameterForDays( conditions.fromDate, zoneId )}` );
        }
        if ( conditions.toDate ) {
            parameters.push( `toDate=${this.createDateParameterForDays( conditions.toDate, zoneId)}` );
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
     * Returns encoded string.
     * @param {string} str - the string to encode
     * @return encoded string
     */
    encodeURIComponent( str: string ) {
        return encodeURIComponent( str ).replace( /[- _.!~*'()]/g, c => '%' + c.charCodeAt( 0 ).toString( 16 ) );
    }
    
    getPayments( fromMonth: string, toMonth: string, limit: number ): Observable<Payment[]> {
        let parameters: string[] = [`toMonth=${toMonth}`, `limit=${limit}`];
        if ( fromMonth != null ) {
            parameters.push( `fromMonth=${fromMonth}` );
        }
        return this.apiService.getData( `/v1/publishers/me/payment/paid?${parameters.join( apiParamSeparator )}` );
    }
}