import { Injectable } from '@angular/core';
import {
    HttpClient,
    HttpResponse,
    HttpHeaders
} from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { mergeMap, map, catchError, takeUntil } from 'rxjs/operators';
import { apiRequestHeader } from '../../constants';
import { StringService } from './string.service';
import { JwtService } from './jwt.service';
import { FileService } from './file.service';
import { env } from '../../../../environments/environment';
import * as uuid from 'uuid';
import { HttpCancelService } from './http-cancel.service';

@Injectable()
export class ApiService {

    constructor( private http: HttpClient, private router: Router, private stringService: StringService, private jwtService: JwtService, private fileService: FileService, private httpCancelService: HttpCancelService ) {}

    /**
     * Send request by GET method and parse response to json.
     * @param {string} path - API url path.
     * @return {Observable<any>}
     */
    getData( path: string ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( ( requestOptions: any ) => {
                return this.http.get<any>( this.getBaseApiUrl() + path, requestOptions ).pipe(
                    map( this.extractBody ),
                    catchError( response  => this.handleError(response, correlationId) )
                );
            } )
        )
    }

    /**
     * Send request by GET method and receives response as text.
     *
     * @param {string} path - API url path.
     * @return {Observable<any>}
     */
    getPlainText( path: string ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( ( requestOptions: any ) => {
                requestOptions.responseType = 'text';
                return this.http.get<any>( this.getBaseApiUrl() + path, requestOptions ).pipe(
                    map( this.extractBody ),
                    catchError( response  => this.handleError(response, correlationId) )
                );
            } )
        );
    }

    /**
     * Send request by GET method without JWT and parse response to json.
     * @param {string} path - API url path.
     * @return {Observable<any>}
     */
    getDataAndExtractDataWithoutJwt( path: string ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.http.get<any>( this.getBaseApiUrl() + path, { headers : new HttpHeaders({
            'X-Correlation-ID': correlationId
        }) } ).pipe(
            map( response => response ),
            catchError( response  => this.handleError(response, correlationId) )
        );
    }

    /**
     *
     * @param {string} path - API url path.
     * @param {string} fileName - name of file when download
     * @param {string} fileType - type of file when download
     * @returns {Observable<any>}
     */
    getBinaryFileData( path: string, fileName: string, fileType: string ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( ( requestOptions: any ) => {
                requestOptions.responseType = 'blob';
                return this.http.get( this.getBaseApiUrl() + path, requestOptions ).pipe(
                    map( response => {
                        this.fileService.downloadBinaryFile( response, fileName, fileType );
                        return null;
                    } ),
                    catchError( response  => this.handleError(response, correlationId) )
                );
            } )
        )
    }

    /**
     * Send request by POST method and parse response to json.
     * @param {string} path API url path.
     * @param {any} data.
     * @return {Observable<any>}
     */
    postDataAndExtractData( path: string, data: any ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( ( requestOptions: any ) => {
                return this.http.post( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions ).pipe(
                    map( response => response ),
                    catchError( response  => this.handleError(response, correlationId) )
                );
            } )
        );
    }

    //TODO
    /**
     * Send request by POST method and parse response to json and check status.
     * @param {string} path - API url path.
     * @param {any} data.
     * @return {Observable<any>}
     */
    postDataAndExtractDataWithStatus( path: string, data: any ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( requestOptions => {
                return this.http.post<any>( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions ).pipe(
                    map( ( response: HttpResponse<any> ) => this.extractDataWithStatus( response ) ),
                    catchError( error => this.handleError(error, correlationId) )
                );
            } )
        );
    }

    /**
     * Send request by POST method and check response status.
     * @param {string} path - API url path.
     * @param {any} data.
     * @return {Observable<any>}
     */
    postDataAndExtractResult( path: string, data: any ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( requestOptions => {
                return this.http.post<any>( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions ).pipe(
                    map( this.extractResult ),
                    catchError( response  => this.handleError(response, correlationId) )
                );
            } )
        );
    }

    /**
     * post data to api and get response status code.
     * @param {string} path - url path
     * @param {any} data
     * @returns {Observable<any>}
     */
    postDataAndGetResponseStatus( path: string, data: any ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( requestOptions => {
                return this.http.post<any>( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions ).pipe(
                    map( ( response: HttpResponse<any> ) => response.status ),
                    catchError( response  => this.handleError(response, correlationId) )
                );
            } )
        );
    }

    /**
     * Send a request with multipart/form-data by POST method and check response status.
     * @param {string} path - API url path
     * @param {FormData} formData
     * @return {Observable<any>}
     */
    postFormDataAndExtractResult( path: string, formData: FormData ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateAuthorizationHeader(correlationId).pipe(
            mergeMap( ( headerList: HttpHeaders ) => {
                return this.http.post<any>( this.getBaseApiUrl() + path, formData, this.generateRequestOptionsByHeaders( headerList ) ).pipe(
                    map( this.extractResult ),
                    catchError( response  => this.handleError(response, correlationId) )
                );
            } )
        );
    }

    /**
     * put data to api and get response status code.
     * @param {string} path - url path
     * @param {any} data
     * @returns {Observable<any>}
     */
    putDataAndGetResponseStatus( path: string, data: any ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( (requestOptions: any) => {
                return this.http.put<any>( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions ).pipe(
                    map( ( response: HttpResponse<any> ) => response.status ),
                    catchError( response  => this.handleError(response, correlationId) )
                );
            } )
        );
    }

    /**
     * Send request by PUT method and parse response to json.
     * @param {string} path - API url path.
     * @param {any} data.
     * @return {Observable<any>}
     */
    putDataAndExtractData( path: string, data: any ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( requestOptions => {
                return this.http.put( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions ).pipe(
                    map( response => response ),
                    catchError( response  => this.handleError(response, correlationId) )
                );
            } )
        );
    }

    putDataDragDrop(path: string, formData: FormData): Observable<any> {
        const correlationId = this.getCorrelationId();
        const options = {
            reportProgress: true,
            observe: 'events',
            correlationId
        };
        return this.jwtService.generateOptionsDragDrop(options).pipe(
            mergeMap(requestOptions => {
                return this.http.put(this.getBaseApiUrl() + path,
                    formData,
                    requestOptions).pipe(
                        takeUntil(this.httpCancelService.onCancelPendingRequests()),
                        map(response => response),
                        catchError( response  => this.handleError(response, correlationId) )
                    );
            })
        );
    }

    /**
     * Send request by PUT method and check response status.
     * @param {string} path - API url path.
     * @param {any} data.
     * @return {Observable<boolean>}
     */
    putDataAndExtractResult( path: string, data: any ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( requestOptions => {
                return this.http.put<any>( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions ).pipe(
                    map( this.extractResult ),
                    catchError( response  => this.handleError(response, correlationId) )
                );
            } )
        );
    }

    /**
     * Send a request with multipart/form-data by PUT method and check response status.
     * @param {string} path - API url path
     * @param {FormData} formData
     * @return {Observable<any>}
     */
    putFormDataAndExtractResult( path: string, formData: FormData ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateAuthorizationHeader(correlationId).pipe(
            mergeMap( ( headerList: HttpHeaders ) => {
                return this.http.put<any>( this.getBaseApiUrl() + path, formData, this.generateRequestOptionsByHeaders( headerList ) ).pipe(
                    map( this.extractResult ),
                    catchError( response  => this.handleError(response, correlationId) )
                );
            } )
        );
    }

    /**
     * Sends a request by PUT method and parse response to json and check status.
     * @param {string} path - API url path.
     * @param {any} data.
     * @return {Observable<any>} responce data and http resopnse code
     */
    putDataAndExtractDataWithStatus( path: string, data: any ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( requestOptions => {
                return this.http.put<any>( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions ).pipe(
                    map( ( response: HttpResponse<any> ) => this.extractDataWithStatus( response ) ),
                        catchError( error => this.handleError(error, correlationId) )
                    );
                } )
        );
    }

    /**
     * Send request by DELETE method and parse response to json.
     * @param {string} path - API url path.
     * @return {Observable<any>}
     */
    deleteData( path: string ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( requestOptions => {
                return this.http.delete<any>( this.getBaseApiUrl() + path, requestOptions ).pipe(
                    map( this.extractResult ),
                    catchError( response  => this.handleError(response, correlationId) )
                );
            } )
        );
    }

    /**
     * Send request by POST method without JWT and check response status.
     * @param {string} path - API url path.
     * @param {any} data.
     * @return {Observable<any>}
     */
    postDataAndExtractResultWithoutJwt( path: string, data: any ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.http.post<any>( this.getBaseApiUrl() + path, JSON.stringify( data ),
                    this.generateRequestOptions( apiRequestHeader.contentType ) ).pipe(
                map( this.extractResult ),
                catchError( response  => this.handleError(response, correlationId) )
        );
    }

    /**
     * Made public for testing.
     */
    handleError( error: Error | any, correlationId: string ): Observable<any> {
        error.stack = error.stack + " :: " + correlationId;
        return throwError( error );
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
    routerNavigate(path: string) {
        this.router.navigate( [ path ] );
    }

    private extractResult( response: HttpResponse<any> ) {
        return response.status == 200;
    }

    private extractBody( response: HttpResponse<any> ) {
        return response.body;
    }

    private extractDataWithStatus( response: HttpResponse<any> ) {
        return {
            data: this.extractBody( response ),
            isStatusOk: this.extractResult( response )
        };
    }

    private generateRequestOptions( correlationId: string, contentType?: string ): any {
        let headerList: HttpHeaders = new HttpHeaders({
            'X-Correlation-ID': correlationId
        });
        if (contentType) {
            headerList.append('Content-Type', contentType);
        }
        return { headers: headerList, observe: 'response' };
    }

    private generateRequestOptionsByHeaders( headerList: HttpHeaders ): any {
        return { headers: headerList, observe: 'response' };
    }

    private getCorrelationId(): string {
        return uuid.v4();
    }
}
