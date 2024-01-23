import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';
import {
    localStorageName,
} from '../../constants';
import { ApiService } from '../common';
import { Account } from '../../models';
 
@Injectable()
export class PublisherAccountService {

    constructor( private apiService: ApiService) { }
    getAccount(): Observable<Account> {
        return this.apiService.getData('/v1/publishers/me/account');
    }

    getCurrency(): Observable<string> {
        return this.apiService.getPlainText( '/v1/publishers/me/currency' );
    }
    
    generateSingleSignOnKey(): Observable<string> {
        const accountId = localStorage.getItem( localStorageName.accountId );
        const userUid = localStorage.getItem( localStorageName.userUid );
        const secretKey = localStorage.getItem( localStorageName.secretKey );
        return this.apiService.getPlainText( `/v1/publishers/me/account/sso-key?accountId=${accountId}&userUid=${userUid}&secretKey=${secretKey}` );
    }

    getOnboardingQuestionProgress(): Observable<string> {
        return this.apiService.getPlainText('/v1/publishers/me/account/onboarding-question-progress');
    }

    updateAccountInformation(data): Observable<boolean> {
        return this.apiService.putFormDataAndExtractResult('/v1/publishers/me/account/social-network', data);
    }

    updateQuestionProcess(data): Observable<boolean> {
        return this.apiService.putDataAndExtractResult('/v1/publishers/me/account/onboarding-question-progress', data);
    }

    getHashedPublisherId(): Observable<string> {
        return this.apiService.getPlainText( '/v1/publishers/me/account/hashed-publisher-id' );
    }
 
    getSsoToken(): Observable<string> {
        return this.apiService.getPlainText( '/v1/publishers/me/account/sso-token' );
    }

    accountSettingsChecking(): Observable<any> {
        return this.apiService.getData('/v1/publisher/me/account-setting-checking');
    }
}
