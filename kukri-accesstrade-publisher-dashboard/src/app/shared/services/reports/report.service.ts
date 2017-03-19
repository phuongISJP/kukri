import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';

import { ApiService } from '../common';
import { CustomReports, CustomReportConditions } from '../../models';
import { apiParamSeparator, localStorageName } from '../../constants';

@Injectable()
export class ReportService {
    constructor(
        private http: Http,
        private apiService: ApiService ) { }

    getCustomReport( siteId: number, conditions: CustomReportConditions ): Observable<CustomReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`,
            `conversionStatus=${conditions.selectedConversionStatus}`,
            `deviceType=${conditions.selectedDeviceType}`];

        if ( conditions.compareFromDate && conditions.compareFromDate.length > 0 && conditions.compareToDate && conditions.compareToDate.length > 0) {
            parameters.push( `compareFromDate=${conditions.compareFromDate}` );
            parameters.push( `compareToDate=${conditions.compareToDate}` );
        }
        
        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );

            if ( conditions.selectedCreativeId && Number( conditions.selectedCreativeId ) > 0 ) {
                parameters.push( `creativeId=${conditions.selectedCreativeId}` );
            }
        }

        return this.apiService.getData( `/v1/publishers/me/reports/custom?${parameters.join( apiParamSeparator )}` );
    }
}