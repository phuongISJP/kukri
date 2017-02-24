import { Injectable } from '@angular/core';
import { Http } from '@angular/http'
import { ApiService } from '../common';
import { Email, Recovery } from '../../models'
import { Observable } from 'rxjs';

@Injectable()
export class ForgotPasswordService {
    constructor(private http: Http, private apiService: ApiService) { }
    
    sendEmail( email:Email ) : Observable<any> {
        return this.apiService.postDataAndExtractResultWithoutJwt(`/passwordrecovery`, email);
    }
    
    sendRecoveryCode( recoveryCode:Recovery) : Observable<any> {
        return this.apiService.postDataAndExtractResultWithoutJwt(`/resetpassword`, recoveryCode);
    }
}