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
}