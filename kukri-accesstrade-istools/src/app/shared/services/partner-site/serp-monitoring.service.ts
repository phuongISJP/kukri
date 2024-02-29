import {Injectable} from '@angular/core';
import {ApiService} from '../common';
import {KeywordList, KeywordListPayload} from '../../models';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {keywordListSG, keywordListID, keywordListMY} from './mock-keyword-list';
import {citiesOfIndonesia, citiesOfMalaysia, citiesOfSingapore} from "./mock-cities";

@Injectable()
export class SerpMonitoringService {

    constructor(
        private apiService: ApiService,
        private http: HttpClient
    ) {
    }

    getKeywordList(countryCode: string): Observable<any> {
        // TODO: replace with `return this.apiService.getData('/v1/staff/google-keyword-analytics/' + countryCode)`;
        return Observable.create((mockObserver: any) => {
            setTimeout(() => {
                switch (countryCode) {
                    case 'SG':
                        mockObserver.next(keywordListSG);
                        break;
                    case 'ID':
                        mockObserver.next(keywordListID);
                        break;
                    case 'MY':
                        mockObserver.next(keywordListMY);
                        break;
                    default:
                        mockObserver.next([]);
                }
                mockObserver.complete();
            }, 1000);
        });
    }

    createKeywordList(payload: KeywordListPayload): Observable<any> {
        return this.apiService.postDataAndExtractData('/v1/staff/google-keyword-analytics', payload);
    }

    updateKeywordList(payload: KeywordList): Observable<any> {
        return this.apiService.putDataAndExtractData('/v1/staff/google-keyword-analytics', payload);
    }

    deleteKeywordList(id: number): Observable<any> {
        return this.apiService.deleteData('/v1/staff/google-keyword-analytics/' + id);
    }

    getCities(countryCode: string): Observable<any> {
        return Observable.create((mockObserver: any) => {
            setTimeout(() => {
                switch (countryCode) {
                    case 'SG':
                        mockObserver.next(citiesOfSingapore);
                        break;
                    case 'ID':
                        mockObserver.next(citiesOfIndonesia);
                        break;
                    case 'MY':
                        mockObserver.next(citiesOfMalaysia);
                        break;
                    default:
                        mockObserver.next([]);
                }
                mockObserver.complete();
            }, 1000);
        });
    }
}
