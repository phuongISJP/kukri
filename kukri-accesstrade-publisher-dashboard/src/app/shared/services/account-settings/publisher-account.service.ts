import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';
 
import { ApiService } from '../common';
import { Password, IndividualAccount, CorporateAccount } from '../../models';
 
@Injectable()
export class PublisherAccountService {
    constructor( private http: Http, private apiService: ApiService) { }
    
    updatePassword(password: Password): Observable<boolean> {
        return this.apiService.putDataAndExtractResult('/v1/publishers/me/password', password);
    }
    
    getAccount(): Observable<any> {
        return this.apiService.getData('/v1/publishers/me/account');
    }
    
    updateIndividual(formData: FormData): Observable<boolean> {
        return this.apiService.putFormDataAndExtractResult('/v1/publishers/me/account/individual', formData);
    }
    
    updateCorporate(formData: FormData): Observable<boolean> {
        return this.apiService.putFormDataAndExtractResult('/v1/publishers/me/account/corporate', formData);
    }

    getCountryCodeBy( accountId: string ): Observable<string> {
        return this.apiService.getPlainTextWithoutJwt( `/publishers/account/country-code?accountId=${accountId}` );
    }
}
