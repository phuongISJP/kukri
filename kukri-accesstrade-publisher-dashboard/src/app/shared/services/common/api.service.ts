import { Injectable } from '@angular/core';
import { Http, Headers, Response } from '@angular/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map'
import { localStorageName, apiRequestHeader } from '../../constants';
import { StringService } from './string.service';
import { TimeService } from './time.service';
import { JwtService } from './jwt.service';
import { env } from '../../../../environments/environment';

@Injectable()
export class ApiService {

    constructor( private http: Http, private router: Router, private stringService: StringService, private timeService: TimeService, private jwtService: JwtService ) { }

    /**
     * Send request by GET method and parse response to json.
     * @param {string} API url path.
     * @return {Observable<any>}
     */
    getData( path: string ): Observable<any> {
        return this.jwtService.generateAuthorization().flatMap(( authorization: string ) => {
            
            let headerList: Headers = new Headers();
            headerList.append( 'Authorization', authorization );
            headerList.append( 'Content-Type', apiRequestHeader.contentType );
            
            return this.http.get( env.apiUrl + path, { headers: headerList })
                .map( this.extractData )
                .catch( this.handleError );
        });
    }

    private extractData( response: Response ) {
        return response.json();
    }

    private handleError( response: Response | any ) {
        
        if ( response.status == 400 ) {
            this.router.navigate( ['/sign-in'] );
        }

        return Observable.throw( null );
    }
}