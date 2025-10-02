import { ErrorLogService } from './../logs/error-log.service';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import {apiRequestHeader, countryCodes, localStorageName, sessionStorageName} from '../../constants';
import { AppState } from '../../../store/app.state';
import * as FilterPreferencesActions from '../../../store/actions/filter-preferences.actions';
import {
    ActivatedAccount,
    EmailCountryCode,
    Recovery,
    SignUpCorporation,
    SignUpIndividual
} from '../../models';
import { StringService } from './string.service';
import { ApiService } from './api.service';
import { env } from '../../../../environments/environment';

@Injectable()
export class AuthService {
    private initialUrl: string = "";

    constructor( 
        private http: HttpClient, 
        private apiService: ApiService, 
        private stringService: StringService, 
        private errorLogService: ErrorLogService,
        private store: Store<AppState>
    ) { }

    get getInitialUrl(): string {
        return this.initialUrl;
    }

    set setInitialUrl( value: string ) {
        this.initialUrl = value;
    }

    /**
     * Save user auth info.
     * @param {string} User id.
     * @param {string} User password.
     * @param {string} correlationId for tracing log
     * @return {Observable<any>}
     */
    signIn( id: string, password: string, correlationId: string, countryCode?: string, isGlobal?: boolean ): Observable<any> {
        return this.stringService.hashSha256( id.toLowerCase() + ':' + this.stringService.hashMd5( password ) ).pipe(
            mergeMap((authorization: string) => this.authenticate(id, authorization, correlationId, countryCode || null, isGlobal || false))
        );
    }

    /**
     * Get user auth info.
     * @param id
     * @param authorization
     * @param {string} correlationId for tracing log
     * @param {string} countryCode
     * @return {Observable<any>}
     */
    authenticate( id: string, authorization: string, correlationId: string, countryCode?: string, isGlobal?: boolean ): Observable<any> {
        let headers: HttpHeaders = new HttpHeaders({
            'Authorization': authorization,
            'Content-Type': apiRequestHeader.contentType,
            'X-Correlation-ID': correlationId
        });
        let params = `/auth/${id}`;
        params += `?isGlobal=${isGlobal}`;
        if (countryCode) params += `&countryCode=${countryCode}`;


        return this.http.get( env.apiUrl + params, { headers: headers }).pipe(
            map( this.saveAuthInfo ),
            catchError( response => this.handleError( response, correlationId ) )
        );
    }

    /**
     * Sign up a corporation account.
     * @param {SignUpCorporation} Sign up info.
     * @return {Observable<boolean>}
     */
    signUpCorporation( account: SignUpCorporation ): Observable<boolean> {
        return this.apiService.postDataAndExtractResultWithoutJwt( '/signup/corporation', account );
    }

    /**
     * Sign up an individual account.
     * @param {SignUpIndividual} Sign up info.
     * @return {Observable<boolean>}
     */
    signUpIndividual( account: SignUpIndividual ): Observable<boolean> {
        return this.apiService.postDataAndExtractResultWithoutJwt( '/signup/individual', account );
    }

    /**
     * Activate an publisher account.
     * @param {string} An activation code.
     * @return {Observable<ActivatedAccount>}
     */
    activate( activationCode: string ): Observable<ActivatedAccount> {
        return this.apiService.postDataAndExtractDataWithoutJwt('/activateaccount', { 'activationCode': activationCode });
    }

    /**
     * Delete user auth info.
     * @return {void}
     */
    signOut(): void {
        localStorage.removeItem( localStorageName.accountId );
        localStorage.removeItem( localStorageName.userUid );
        localStorage.removeItem( localStorageName.secretKey );
        localStorage.removeItem( localStorageName.zoneId );
        localStorage.removeItem( localStorageName.currentSiteId );
        localStorage.removeItem( localStorageName.customReport );
        localStorage.removeItem( localStorageName.dailyReport );
        localStorage.removeItem( localStorageName.monthlyReport );
        localStorage.removeItem( localStorageName.conversionReport );
        localStorage.removeItem( localStorageName.creativeReport );
        localStorage.removeItem( localStorageName.campaignReport );
        localStorage.removeItem( localStorageName.monthlyDeviceReport );
        localStorage.removeItem( localStorageName.dailyDeviceReport );
        localStorage.removeItem( localStorageName.summaryReport );
        localStorage.removeItem( localStorageName.refereeReport );
        localStorage.removeItem( localStorageName.urlsShowing );
        localStorage.removeItem( localStorageName.otpToken);
        
        // Clear session storage for filter preferences via NgRx
        this.store.dispatch(FilterPreferencesActions.clearSessionStorage());
    }

    /**
     * Check if user auth info is available or not.
     * @return {boolean} Whether user auth info is available or not.
     */
    isSignedIn(): boolean {
        return localStorage.getItem( localStorageName.accountId ) != null
            && localStorage.getItem( localStorageName.userUid ) != null
            && localStorage.getItem( localStorageName.secretKey ) != null;
    }

    sendRecoveryCodeBy( emailCountryCode: EmailCountryCode ) : Observable<any> {
        return this.apiService.postDataAndExtractResultWithoutJwt('/passwordrecovery', emailCountryCode);
    }

    resendActivationLinkBy( emailCountryCode: EmailCountryCode ) : Observable<number> {
            return this.apiService.postDataAndGetResponseStatusWithoutJwt('/resendActivationLink', emailCountryCode);
    }

    resetPassword( recoveryCode:Recovery) : Observable<any> {
        return this.apiService.postDataAndExtractResultWithoutJwt('/resetpassword', recoveryCode);
    }

    /**
     * Made public for testing.
     */
    handleError(response: any, correlationId: string) {
        if (response instanceof Error) {
            this.errorLogService.handleErrorLog(response.stack, correlationId);
            response.stack += " :: " + correlationId;
        } else {
            this.errorLogService.handleErrorLog(response.message, correlationId);
            response.message += " :: " + correlationId
        }
        return throwError(() => response);
    }

    private saveAuthInfo( response: any ) {
        localStorage.setItem( localStorageName.accountId, response.accountId );
        localStorage.setItem( localStorageName.userUid, response.userUid );
        localStorage.setItem( localStorageName.secretKey, response.secretKey );

        return '';
    }
}
