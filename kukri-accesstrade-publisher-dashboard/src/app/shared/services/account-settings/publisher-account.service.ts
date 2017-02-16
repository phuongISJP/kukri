import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';
 
import { ApiService } from '../common';
import { Password } from '../../models';
 
@Injectable()
export class PublisherAccountService {
    constructor( private http: Http, private apiService: ApiService) { }
    
    updatePassword(password: Password): Observable<boolean> {
        return this.apiService.putDataAndExtractResult('/v1/publishers/me/password', password);
    }
}