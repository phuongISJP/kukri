import { Injectable } from '@angular/core';
import { Http, Headers, Response } from '@angular/http';
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map';
import { localStorageName, apiRequestHeader } from '../../constants';
import { StringService } from './string.service';
import { env } from '../../../../environments/environment';

@Injectable()
export class AuthService {

    constructor( private http: Http, private stringService: StringService ) { }

    /**
     * Save user auth info.
     * @param {string} User id.
     * @param {string} User password.
     * @return {Observable<any>}
     */
    signIn( id: string, password: string ): Observable<any> {
        return this.stringService.hashSha256( id + ':' + this.stringService.hashMd5( password ) )
            .flatMap(( authorization: string ) => {

                let headerList: Headers = new Headers();
                headerList.append( 'Authorization', authorization );
                headerList.append( 'Content-Type', apiRequestHeader.contentType );

                return this.http.get( env.apiUrl + `/auth/${id}`, { headers: headerList })
                    .map( this.saveAuthInfo )
                    .catch( this.handleError );
            });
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