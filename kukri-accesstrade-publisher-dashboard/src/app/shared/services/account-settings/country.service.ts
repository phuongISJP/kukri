import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Country } from '../../models';
import { ApiService } from '../common';
import { CountryCompany } from "../../models/about-us/about-us.model";

@Injectable()
export class CountryService {
    constructor( private apiService: ApiService ) { }

    getCountries(): Observable<Country[]> {
        return this.apiService.getDataAndExtractDataWithoutJwt( '/countries' );
    }

    getCountryCompany( countryCode: string ): Observable<CountryCompany> {
        return this.apiService.getData( `/v1/countries/company?countryCode=${countryCode}` );
    }
}