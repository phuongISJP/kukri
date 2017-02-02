import { Injectable } from '@angular/core';
import { Http, Headers, Response } from '@angular/http';
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map'
import { localStorageName, apiRequestHeader } from '../../constants';
import { StringService } from './string.service';
import { env } from '../../../../environments/environment';

@Injectable()
export class AuthService {

    constructor(private http: Http, private stringService: StringService) { }

    signIn(id: string, password: string): Observable<any> {
        return this.stringService.hashSha256(id + ':' + this.stringService.hashMd5(password))
            .flatMap((authorization: string) => {

                let headerList: Headers = new Headers();
                headerList.append('Authorization', authorization);
                headerList.append('Content-Type', apiRequestHeader.contentType);

                return this.http.get(env.apiUrl + `/auth/${id}`, { headers: headerList })
                    .map((response: Response) => {
                        let responseJson = response.json();

                        localStorage.setItem(localStorageName.accountId, responseJson.accountId);
                        localStorage.setItem(localStorageName.userUid, responseJson.userUid);
                        localStorage.setItem(localStorageName.secretKey, responseJson.secretKey);

                        return;
                    })
                    .catch((error: Response | any) => {
                        return Observable.throw(null);
                    });
            });
    }

    signOut(): void {
        localStorage.removeItem(localStorageName.accountId);
        localStorage.removeItem(localStorageName.userUid);
        localStorage.removeItem(localStorageName.secretKey);
    }

    isSignedIn(): boolean {
        return localStorage.getItem(localStorageName.accountId) != null
            && localStorage.getItem(localStorageName.userUid) != null
            && localStorage.getItem(localStorageName.secretKey) != null;
    }
}