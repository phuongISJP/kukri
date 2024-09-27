import { Injectable } from '@angular/core';
import { ApiService, MomentService } from '../common';
import { BankAccountHistoryConditions } from '../../models';
import { apiParamSeparator } from '../../constants';
import { SharedFunctions } from '../../functions/shared-functions';

@Injectable()
export class BankAccountService {
    constructor(
        private apiService: ApiService,
        private momentService: MomentService,
        public fn: SharedFunctions
    ) {
    }

    getBankAccountHistory( conditions: BankAccountHistoryConditions ) {
        const parameters: string[] = [
            `fromDate=${this.createDateParameter( conditions.fromDate )}`,
            `toDate=${this.createDateParameter( conditions.toDate )}`];
        return this.apiService.getData( `/v1/staff/reports/bank-account-update-history?${parameters.join( apiParamSeparator )}`);
    }

    getBankAccountHistoryDetails( id: number ) {
        return this.apiService.getData( `/v1/staff/bank-details/${id}` );
    }

    /**
     * Returns date parameter.
     * @param {string} date - the raw date parameter
     * @param {zoneId} zoneId - zoneId of the country
     * @param {number} numberOfDays - number of days need to be added.
     * @return encoded date with zoneId
     */
    createDateParameter( date: string ): string {
        const dateTime = this.momentService.getMomentDate( date );
        return this.fn.encodeURIComponent( dateTime.format() );
    }
}
