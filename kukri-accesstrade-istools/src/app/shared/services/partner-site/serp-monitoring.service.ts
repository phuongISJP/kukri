import { Injectable } from '@angular/core';
import { ApiService } from '../common';
import {
    KeywordListPayload,
    SaveSettingPayload,
    UpdateKeywordListPayload
} from '../../models';
import { Observable } from 'rxjs';

@Injectable()
export class SerpMonitoringService {

    constructor(
        private apiService: ApiService,
    ) {
    }

    getKeywordList( countryCode: string ): Observable<any> {
        return this.apiService.getData( '/v1/staff/google-keyword-analytics/' + countryCode );
    }

    createKeywordList( payload: KeywordListPayload ): Observable<any> {
        return this.apiService.postDataAndExtractData( '/v1/staff/google-keyword-analytics', payload );
    }

    updateKeywordList( id: number, payload: UpdateKeywordListPayload ): Observable<any> {
        return this.apiService.putDataAndExtractData( '/v1/staff/google-keyword-analytics/' + id, payload );
    }

    deleteKeywordList( id: number ): Observable<any> {
        return this.apiService.deleteData( '/v1/staff/google-keyword-analytics/' + id );
    }

    getSetting( countryCode: string ): Observable<any> {
        return this.apiService.getData( '/v1/staff/google-keyword-analytics-setting/' + countryCode );
    }

    saveSetting( payload: SaveSettingPayload ): Observable<any> {
        return this.apiService.putDataAndExtractData( '/v1/staff/google-keyword-analytics-setting', payload );
    }

    getCities( countryCode: string ): Observable<any> {
        return this.apiService.getData( '/v1/staff/find-cities/' + countryCode );
    }
}
