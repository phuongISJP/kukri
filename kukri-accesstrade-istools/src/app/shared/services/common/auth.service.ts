import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { mergeMap, map, catchError } from 'rxjs/operators';
import { localStorageName, apiRequestHeader } from '../../constants';
import { StringService } from './string.service';
import { ApiService } from './api.service';
import { env } from '../../../../environments/environment';

@Injectable()
export class AuthService {

    constructor( private http: HttpClient, private apiService: ApiService, private stringService: StringService ) { }

    /**
     * Save user auth info.
     * @param {string} User id.
     * @param {string} User password.
     * @return {Observable<any>}
     */
    signIn( id: string, password: string ): Observable<any> {
        return this.stringService.hashSha256( id + ':' + this.stringService.hashMd5( password ) ).pipe(
            mergeMap( ( authorization: string ) => this.authenticate(id, authorization) )
        );
    }
    
    /**
     * Get user auth info.
     * @param {string} User id.
     * @param {string} User authorization.
     * @return {Observable<any>}
     */
    authenticate( id: string, authorization: string ): Observable<any> {
        let headers: HttpHeaders = new HttpHeaders({
            'Authorization': authorization,
            'Content-Type': apiRequestHeader.contentType
        });

        return this.http.get( env.apiUrl + `/staff/auth/${id}`, { headers: headers }).pipe(
            map( this.saveAuthInfo ),
            catchError( this.handleError )
        );
    }

    /**
     * Delete user auth info.
     * @return {void}
     */
    signOut(): void {
        localStorage.removeItem( localStorageName.accountId );
        localStorage.removeItem( localStorageName.userUid );
        localStorage.removeItem( localStorageName.secretKey );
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
    
    private saveAuthInfo( response: HttpResponse<any> ): any {
        localStorage.setItem( localStorageName.accountId, response.body.accountId );
        localStorage.setItem( localStorageName.userUid, response.body.userUid );
        localStorage.setItem( localStorageName.secretKey, response.body.secretKey );

        return '';
    }

    private handleError( response: HttpResponse<any> | any ) {
        return throwError( null );
    }
}