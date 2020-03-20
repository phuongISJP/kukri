import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';
 
import { ApiService } from '../common';
import { Account } from '../../models';
 
@Injectable()
export class PublisherAccountService {
    constructor( private apiService: ApiService) { }
    
    
    getAccount(): Observable<Account> {
        return this.apiService.getData('/v1/publishers/me/account');
    }
    
    getEmail(): Observable<String> {
        return this.apiService.getPlainText( '/v1/publishers/me/account/email' );
    }
}
