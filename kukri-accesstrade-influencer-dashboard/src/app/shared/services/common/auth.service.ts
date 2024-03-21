import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { localStorageName, apiRequestHeader } from '../../constants';
import { InfluencerUser } from '../../models';
import { ApiService } from './api.service';
import { StringService } from './string.service';

@Injectable()
export class AuthService {

    constructor( private http: HttpClient, private apiService: ApiService, private stringService: StringService ) { }

    /**
     * Get influencer publisher auth information.
     * @param {influencerUser} influencer user obtained from social network
     * @param {correlationId} ID for tracing log
     * @return {Observable<any>}
     */
    authenticateOauth( influencerUser: InfluencerUser, correlationId: string ): Observable<any> {
        return this.apiService.postDataAndExtractDataWithoutJwt('/publishers/auth/oauth', influencerUser, correlationId).pipe(
            map ( this.saveAuthInfo ),
            catchError( error => this.handleError(error, correlationId) )
        );
    }

    /**
     * Get influencer auth information.
     * @param {token} SSO token obtained from publisher dashboard
     * @return {Observable<any>}
     */
    validateToken( token: string ): Observable<any> {
        const encodedToken = this.encodeURIComponent( token );
        return this.apiService.getDataAndExtractDataWithoutJwt( `/publishers/sso-auth?token=${encodedToken}`);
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
        localStorage.removeItem( localStorageName.sortBy );
        localStorage.removeItem( localStorageName.sortType );
        localStorage.removeItem( localStorageName.otpToken );
        localStorage.removeItem( localStorageName.countDownDate );
        localStorage.removeItem( localStorageName.resendOtpCountDown );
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

    saveAuthInfo( response: any ) {
        localStorage.setItem( localStorageName.accountId, response.accountId );
        localStorage.setItem( localStorageName.userUid, response.userUid );
        localStorage.setItem( localStorageName.secretKey, response.secretKey );

        return '';
    }

    private handleError( response: HttpResponse<any> | any, correlationId: string ) {
        response.stack += ` :: ${correlationId}`;
        return throwError( response );
    }

    /**
     * Returns encoded string.
     * @param {string} str - the string to encode
     * @return encoded string
     */
    encodeURIComponent( str: string ) {
        return encodeURIComponent( str ).replace( /[- _.!~*'()]/g, function ( c ) {
            return '%' + c.charCodeAt( 0 ).toString( 16 );
        } );
    }

    /**
     * Save user auth information.
     * @param {string} User ID.
     * @param {string} User password.
     * @param {string} correlationId for tracing log.
     * @param {string} countryCode given country code
     * @return {Observable<any>}
     */
    signIn(id: string, password: string, correlationId: string, countryCode: string): Observable<any> {
        return this.stringService.hashSha256(id.toLowerCase() + ':' + this.stringService.hashMd5(password)).pipe(
            mergeMap((authorization: string) => this.influencerAuthenticate(id, authorization, correlationId, countryCode))
        );
    }

    /**
     * Get user auth information.
     * @param {string} User ID.
     * @param {string} User authorization.
     * @param {string} correlationId for tracing log.
     * @param {string} countryCode given country code
     * @return {Observable<any>}
     */
     influencerAuthenticate(id: string, authorization: string, correlationId: string, countryCode: string): Observable<any> {
        let headers: HttpHeaders = new HttpHeaders({
            'Authorization': authorization,
            'Content-Type': apiRequestHeader.contentType,
            'X-Correlation-ID': correlationId
        });
        return this.http.get(this.apiService.getBaseApiUrl() + `/influencer/auth/${id}?countryCode=${countryCode}`, { headers: headers }).pipe(
            map(this.saveAuthInfo),
            catchError(response => this.handleError(response, correlationId))
        );
    }
}
