import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService, LocalizationService, MomentService } from '../common';
import {
    RewardReport,
    SummaryReportConditions,
    RewardSummaryReport,
    EngagementSummaryReport,
    ConversionReportConditions,
    Payment
} from '../../models';
import { apiParamSeparator } from '../../constants';
import { ConversionReport } from '../../models/reports/reward-detail';

@Injectable()
export class ReportService {
    
    constructor(
            private apiService: ApiService,
            private localizationService: LocalizationService,
            private momentService: MomentService) { }

    getConversionGroupedByTransactionReport( conditions: ConversionReportConditions): Observable<RewardReport[]> {
        const parameters: string[] = [
            `limit=${conditions.limit}`,
            `offset=${conditions.offset}`];
        if ( conditions.fromDate ) {
            parameters.push( `fromDate=${this.createDateParameterForDays( conditions.fromDate )}` );
        }
        if ( conditions.toDate ) {
            parameters.push( `toDate=${this.createDateParameterForDays( conditions.toDate)}` );
        }
        if ( conditions.siteId !== '0' ) {
            parameters.push( `siteId=${conditions.siteId}` );
        }

        return this.apiService.getData(`/v1/publishers/me/reports/conversion/grouped-by-transaction?${parameters.join( apiParamSeparator )}`);
    }

    getMonthlyEngagementReport( conditions: SummaryReportConditions, zoneId: string ): Observable<EngagementSummaryReport> {
        let parameters: string[] = [
            `fromDate=` + this.createDateParameterForMonths( conditions.fromDate, zoneId ),
            `toDate=` + this.createDateParameterForMonths( conditions.toDate, zoneId, 1 )
        ];
        return this.apiService.getData( `/v1/publishers/me/reports/summary/engagement?${parameters.join( apiParamSeparator )}` );
    }
    
    getRewardsSummaryReport(): Observable<RewardSummaryReport> {
        return this.apiService.getData( `/v1/publishers/me/reports/summary/reward` );
    }

    /**
     * Returns date parameter for day.
     * @param {string} date - the raw date.
     * @param {number} numberOfDays - number of days need to be added.
     * @return encoded date
     */
    createDateParameterForDays( date: string, numberOfDays: number = 0 ) {
        const dateTime = this.momentService.addDays( date, numberOfDays );
        return this.encodeURIComponent( dateTime );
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
     * Returns formatted dateTime parameter.
     * @param {string} date - the raw utc date.
     * @param {string} zoneId of publisher's country.
     * @return encoded formatted dateTime parameter with timezone
     */
    createFormattedDateTime( date: string, zoneId: string) {
        const dateTime = this.momentService.getFormattedUtcDateWithZoneId( date,'YYYY-MM-DDTHH:mm:ss', zoneId );
        return this.encodeURIComponent( dateTime );
    }

    /**
     * Returns formatted dateTime parameter.
     * @param {string} date - the raw date.
     * @return encoded formatted dateTime parameter without timezone
     */
    createFormattedDateTimeWithoutZone(date: string) {
        const dateTime = this.momentService.getFormattedDateWithoutZone(date, 'YYYY-MM-DDTHH:mm:ss');
        return this.encodeURIComponent(dateTime);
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
        if ( fromMonth ) {
            parameters.push( `fromMonth=${fromMonth}` );
        }
        return this.apiService.getData( `/v1/publishers/me/payment/paid?${parameters.join( apiParamSeparator )}` );
    }

    getRewardDetail(transactionId: string, status: string, conversionTime: string, siteId: string): Observable<ConversionReport> {
        const parameters: string[] = [
            `transactionId=${transactionId}`,
            `status=${status}`,
            `conversionTime=${this.createFormattedDateTimeWithoutZone(conversionTime)}`,
            `siteId=${siteId}`,
        ];
        return this.apiService.getData(`/v1/publishers/me/reports/reward/detail?${parameters.join( apiParamSeparator )}`);
    }
}
