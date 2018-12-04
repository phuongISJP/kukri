import { Injectable } from '@angular/core';
import { Http, Headers, Response } from '@angular/http';
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map';
import 'rxjs/Rx' ;
import { localStorageName, apiRequestHeader } from '../../constants';
import { StringService } from './string.service';
import { ApiService } from './api.service';
import { env } from '../../../../environments/environment';

@Injectable()
export class AuthService {

    constructor( private http: Http, private apiService: ApiService, private stringService: StringService ) { }

    /**
     * Save user auth info.
     * @param {string} User id.
     * @param {string} User password.
     * @return {Observable<any>}
     */
    signIn( id: string, password: string ): Observable<any> {
        return this.stringService.hashSha256( id + ':' + this.stringService.hashMd5( password ) )
            .flatMap(( authorization: string ) => {

                return this.authenticate(id, authorization);
            });
    }
    
    /**
     * Get user auth info.
     * @param {string} User id.
     * @param {string} User authorization.
     * @return {Observable<any>}
     */
    authenticate( id: string, authorization: string ): Observable<any> {
        let headers: Headers = new Headers();
        headers.append( 'Authorization', authorization );
        headers.append( 'Content-Type', apiRequestHeader.contentType );

        return this.http.get( env.apiUrl + `/staff/auth/${id}`, { headers: headers })
            .map( this.saveAuthInfo )
            .catch( this.handleError );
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
    
    private saveAuthInfo( response: Response ) {
        let responseJson = response.json();

        localStorage.setItem( localStorageName.accountId, responseJson.accountId );
        localStorage.setItem( localStorageName.userUid, responseJson.userUid );
        localStorage.setItem( localStorageName.secretKey, responseJson.secretKey );

        return;
    }

    private handleError( response: Response | any ) {
        return Observable.throw( null );
    }
}