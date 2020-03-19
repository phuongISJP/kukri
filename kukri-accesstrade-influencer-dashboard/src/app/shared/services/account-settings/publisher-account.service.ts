import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';
 
import { ApiService } from '../common';
import {} from '../../models';
 
@Injectable()
export class PublisherAccountService {
    constructor( private apiService: ApiService) { }
    
    
    getAccount(): Observable<any> {
        return this.apiService.getData('/v1/publishers/me/account');
    }
    
    getEmail(): Observable<String> {
        return this.apiService.getPlainText( '/v1/publishers/me/account/email' );
    }
}
