import { Injectable } from '@angular/core';
import { Http, Headers, RequestOptions } from '@angular/http';
import { Observable } from 'rxjs';
 
import { ApiService } from '../common';
import { IndividualAccount, CorporateAccount } from '../../models';
 
@Injectable()
export class AccountDetailsService {

    constructor( private http: Http, private apiService: ApiService) { }
 
    getAccount(): Observable<any> {
        return this.apiService.getData('/v1/publishers/me/account');
    }
    
    updateIndividual(individual: IndividualAccount): Observable<boolean> {
        console.log(JSON.stringify( individual ));
        return this.apiService.putDataAndExtractResult('/v1/publishers/me/account/individual', individual);
    }
    
    updateCorporate(formData: FormData): Observable<boolean> {
        return this.apiService.putFormDataAndExtractResult('/v1/publishers/me/account/corporate', formData);
    }
}