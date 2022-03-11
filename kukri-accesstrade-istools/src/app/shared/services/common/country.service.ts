import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Country } from '../../models';
import { ApiService } from "./api.service";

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

    getPermittedCountries(): Observable<Country[]> {
        return this.apiService.getData( '/v1/countries/permitted' );
    }

    getGlobalCountryCode(): Observable<string> {
        return this.apiService.getPlainText( '/v1/staff/country/global-country-code' );
    }

    getCurrency(countryCode: string): Observable<string> {
        return this.apiService.getPlainText( `/v1/countries/currency/${countryCode}` );
    }
}