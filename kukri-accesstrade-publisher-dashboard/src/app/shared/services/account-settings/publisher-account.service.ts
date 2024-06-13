import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import {BehaviorSubject, Observable} from 'rxjs';
 
import { ApiService } from '../common';
import { Password, IndividualAccount, CorporateAccount } from '../../models';
import { localStorageName } from '../../constants';

@Injectable()
export class PublisherAccountService {
    constructor( private http: Http, private apiService: ApiService) { }
    publisherAccount: BehaviorSubject<any> = new BehaviorSubject<any>(null);
    publisherAccount$ = this.publisherAccount.asObservable();

    setPublisherAccount( publisherAccount: any ) {
        this.publisherAccount.next( publisherAccount );
    }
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

    isAccountActivated(): Observable<boolean> {
        return this.apiService.getData( '/v1/publishers/me/account/is-activated' );
    }

    getOnboardingStatus(): Observable<string> {
        return this.apiService.getPlainText( '/v1/publishers/me/account/onboarding-status' );
    }

    updateOnboardingStatus( onboardingStatus: string ): Observable<boolean> {
        return this.apiService.putDataAndExtractResult( '/v1/publishers/me/account/onboarding-status', onboardingStatus );
    }

    getEmail(): Observable<string> {
        return this.apiService.getPlainText( '/v1/publishers/me/account/email' );
    }

    getOnboardingTaskProgress(): Observable<any> {
        return this.apiService.getData('/v1/publishers/me/account/onboarding-task-progress');
    }

    generateSingleSignOnKey(): Observable<string> {
        const accountId = localStorage.getItem( localStorageName.accountId );
        const userUid = localStorage.getItem( localStorageName.userUid );
        const secretKey = localStorage.getItem( localStorageName.secretKey );
        return this.apiService.getPlainText( `/v1/publishers/me/account/sso-key?accountId=${accountId}&userUid=${userUid}&secretKey=${secretKey}` );
    }

    getHashedPublisherId(): Observable<string> {
        return this.apiService.getPlainText( '/v1/publishers/me/account/hashed-publisher-id' );
    }

    isGlobalPublisher(): Observable<boolean> {
        return this.apiService.getData('/v1/publishers/me/account/is-global-publisher');
    }

    getCurrency(): Observable<string> {
        return this.apiService.getPlainText( '/v1/publishers/me/currency' );
    }

    getIsSmartLinkTagIsEnabled(): Observable<boolean> {
        return this.apiService.getData( '/v1/publishers/me/is-smart-link-tag-enabled' );
    }

    accountSettingsChecking(): Observable<any> {
        return this.apiService.getData('/v1/publisher/me/account-setting-checking');
    }
}
