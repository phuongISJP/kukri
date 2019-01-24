import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Country } from '../../models';
import { ApiService } from '../common';
import { CompanyDetails } from "../../models/about-us/company-details.model";

@Injectable()
export class CountryService {
    constructor( private apiService: ApiService ) { }

    getCountries(): Observable<Country[]> {
        return this.apiService.getDataAndExtractDataWithoutJwt( '/countries' );
    }

    getCompanyDetails(): Observable<CompanyDetails> {
        return this.apiService.getData( '/v1/countries/company' );
    }

    getCurrency(): Observable<string> {
        return this.apiService.getPlainText( '/v1/countries/currency' );
    }
}