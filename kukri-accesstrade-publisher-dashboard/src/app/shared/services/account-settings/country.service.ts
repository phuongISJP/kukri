import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Country } from '../../models';
import { ApiService } from '../common';
import { CompanyDetails } from "../../models/about-us/company-details.model";
import { FaqDetails } from "../../models/faq/faq-details.model";

@Injectable()
export class CountryService {
    constructor( private apiService: ApiService ) { }

    getActivatedCountries(): Observable<Country[]> {
        return this.apiService.getDataAndExtractDataWithoutJwt( '/countries/activated' );
    }

    getCompanyDetails(): Observable<CompanyDetails> {
        return this.apiService.getData( '/v1/countries/company' );
    }

    getFaqDetails(): Observable<FaqDetails> {
        return this.apiService.getData( '/v1/countries/faq-details' );
    }
}