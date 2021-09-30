import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { Country } from '../../models';
import { ApiService } from "./api.service";
import { localStorageName } from '../../../shared/constants';

@Injectable()
export class CountryService {
    constructor( private apiService: ApiService ) {
    }

    getCountries(): Observable<Country[]> {
        return this.apiService.getDataAndExtractDataWithoutJwt( '/countries' );
    }

    getStaffCountryCode(): Observable<string> {
        return this.apiService.getPlainText( '/v1/staff/country/country-code' );
    }

    getActiveCountries(): Observable<Country[]> {
        return this.apiService.getDataAndExtractDataWithoutJwt( '/countries/active' );
    }

    getActiveCountriesForInfluencer(): Observable<Country[]> {
        return this.apiService.getDataAndExtractDataWithoutJwt( '/countries/influencer/active' );
    }

    getPermittedCountries(): Observable<Country[]> {
        return this.apiService.getData( '/v1/countries/permitted' );
    }

    getZoneId(): Observable<String> {
        const localStorageZoneId: string = localStorage.getItem( localStorageName.zoneId );
        if ( localStorageZoneId ) {
            return of( localStorageZoneId );
        }
        return this.apiService.getPlainText( '/v1/countries/zone-id' ).pipe(
                map( (zoneId: string) => {
                    localStorage.setItem( localStorageName.zoneId, zoneId );
                    return zoneId;
                } )
        );
    }

    getCountryCode(): string {
        return localStorage.getItem(localStorageName.countryCode)
    }

    getPublisherCountryCode(): Observable<string> {
        return this.apiService.getPlainText( '/v1/publishers/me/country/country-code' );
    }
}