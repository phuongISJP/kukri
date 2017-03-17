import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';

import { ApiService } from '../common';
import { CheckboxNamesPipe, ItemValuesPipe, CheckboxFilterPipe } from '../../pipes';
import { CustomReports, ItemGroup, Checkbox, TextLink } from '../../models';
import { apiParamValueSeparator, apiParamSeparator } from '../../constants';

@Injectable()
export class ReportService {
    constructor(
        private http: Http,
        private apiService: ApiService,
        private checkboxNamesPipe: CheckboxNamesPipe,
        private itemValuesPipe: ItemValuesPipe,
        private checkboxFilterPipe: CheckboxFilterPipe ) { }

    getCustomReport(
        siteId = 5568,
        campaignId = 22,
        deviceType = 'ALL',
        creativeId = 0,
        conversionStatus = 'OCCURED',
        fromDate = '2017-01-01',
        toDate = '2017-01-31',
        compareFromDate = '2016-01-01',
        compareToDate = '2016-01-31' ): Observable<CustomReports> {
        let parameters: string[] = [`siteId=${siteId}`, `fromDate=${fromDate}`, `toDate=${toDate}`];

//        if ( campaignId && campaignId > 0 ) {
//            parameters.push( `campaignId=${campaignId}` );
//        }

        if ( deviceType ) {
            parameters.push( `deviceType=${deviceType}` );
        }

        if ( creativeId && creativeId > 0 ) {
            parameters.push( `creativeId=${creativeId}` );
        }

        if ( conversionStatus ) {
            parameters.push( `conversionStatus=${conversionStatus}` );
        }

        if ( compareFromDate ) {
            parameters.push( `compareFromDate=${compareFromDate}` );
        }

        if ( compareToDate ) {
            parameters.push( `compareToDate=${compareToDate}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/custom?${parameters.join( apiParamSeparator )}` );
    }
}