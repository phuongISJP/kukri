import { Injectable } from '@angular/core';
import {
    HttpClient, HttpHeaders,
} from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { domainExtensionByCountryCode } from '../../constants';
import { env } from '../../../../environments/environment';
import * as uuid from 'uuid';

@Injectable()
export class ApiService {

    constructor( private http: HttpClient,
        private router: Router ) {
    }

    /**
     * Send request by GET method and parse response to json.
     * @param {string} path - API url path
     * @param {string} countryCode - code of country for getting domain extension
     * @return {Observable<any>}
     */
    getData( path: string, countryCode: string ): Observable<any> {
        const apiUrl: string = this.getBaseApiUrl() + this.getDomainExtension( countryCode ) + path;
        return this.http.get<any>( apiUrl, this.generateRequestOptions() ).pipe(
            map( response => response ),
            catchError( response => this.handleError( response ) )
        );
    }

    /**
     * Made public for testing.
     */
    handleError( response: any ) {
        if ( response instanceof Error ) {
            return throwError( response );
        }
        return throwError( new Error( response.message ) );
    }

    /**
     * Made public for testing.
     */
    getBaseApiUrl(): string {
        return env.apiUrl;
    }

    /**
     * Made public for testing.
     */
    getDomainExtension( countryCode: string ): string {
        if ( this.isDomainExtensionRequired() ) {
            return domainExtensionByCountryCode.find(
                domainExtension => domainExtension.name == countryCode.toLowerCase()
            ).value.toString();
        }
        return '';
    }

    /**
     * Made public for testing.
     */
    isDomainExtensionRequired(): boolean {
        return env.isDomainExtensionRequired;
    }

    /**
     * Visible for testing.
     */
    generateRequestOptions(): any {
        let headerList: HttpHeaders = new HttpHeaders({
            'X-Correlation-ID': uuid.v4()
        });
        return { headers: headerList, observe: 'response' };
    }
}