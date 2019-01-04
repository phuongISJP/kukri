import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Country } from '../../models';
import { ApiService } from '../common';

@Injectable()
export class CountryService {
    constructor( private apiService: ApiService ) { }

    getCountries(): Observable<Country[]> {
        return this.apiService.getDataAndExtractResultWithoutJwt( '/countries' );
    }
}