import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { apiRequestHeader } from '../../constants';
import { env } from '../../../../environments/environment';
import { JwtService } from './jwt.service';
import { FileService } from './file.service';
import { ErrorLogService } from "../logs";
import * as uuid from 'uuid';

@Injectable()
export class ApiService {

    constructor( private http: HttpClient,
                 private router: Router,
                 private jwtService: JwtService,
                 private fileService: FileService,
                 private errorLogService: ErrorLogService ) {
    }

    /**
     * Send request by GET method and parse response to json.
     * @param {string} path - API url path.
     * @return {Observable<any>}
     */
    getData(path: string): Observable<any> {
        const correlationId = uuid.v4();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( ( requestOptions: any ) => {
                return this.http.get<any>( this.getBaseApiUrl() + path, requestOptions ).pipe(
                    map( this.extractBody ),
                    catchError( response => this.handleError( response, correlationId ) )
                );
            } )
        )
    }

    getDataWithOtpToken( path: string, otpToken: string ): Observable<any> {
        const correlationId = uuid.v4();
        return this.jwtService.generateRequestOptionsWithOtpToken(correlationId, otpToken).pipe(
            mergeMap( ( requestOptions: any ) => {
                return this.http.get<any>( this.getBaseApiUrl() + path, requestOptions ).pipe(
                    map( this.extractBody ),
                    catchError( response => this.handleError( response, correlationId ) )
                );
            } )
        )
    }

    putFormDataWithOtpToken( path: string, formData: FormData, otpToken: string ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateAuthorizationHeader(correlationId).pipe(
            mergeMap( ( headerList: HttpHeaders ) => {
                return this.http.put<any>( this.getBaseApiUrl() + path, formData, this.generateRequestHeaderWithOtpToken( headerList, otpToken ) ).pipe(
                    map( this.extractResult ),
                    catchError( response => this.handleError( response, correlationId ) )
                );
            } )
        );
    }

    getOTP( path: string ): Observable<any> {
        const correlationId = uuid.v4();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( ( requestOptions: any ) => {
                return this.http.get<any>( this.getBaseApiUrl() + path, requestOptions ).pipe(
                    map( this.extractResult ),
                    catchError( response => this.handleError( response, correlationId ) )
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
                    catchError( response => this.handleError( response, correlationId ) )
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
            catchError( response => this.handleError( response, correlationId ) )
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
                return this.http.get<any>( this.getBaseApiUrl() + path, requestOptions ).pipe(
                    map( ( response: HttpResponse<any> ) => {
                        this.fileService.downloadBinaryFile( response.body, fileName, fileType );
                        return null;
                    } ),
                    catchError( response => this.handleError( response, correlationId ) )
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
                    catchError( response => this.handleError( response, correlationId ) )
                );
            } )
        );
    }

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
                    catchError( error => this.handleError( error, correlationId ) )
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
                    catchError( response => this.handleError( response, correlationId ) )
                );
            } )
        );
    }
    /**
     * Send request by POST method and get response event.
     * @param {string} path - API url path.
     * @param {any} data.
     * @return {Observable<any>}
     */
    postDataAndExtractResultWithEvent( path: string, data: any ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptionsEvent(correlationId).pipe(
            mergeMap( requestOptions => {
                return this.http.post<any>( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions ).pipe(
                    map( response => response),
                    catchError( response => this.handleError( response, correlationId ) )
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
                    catchError( response => this.handleError( response, correlationId ) )
                );
            } )
        );
    }

    /**
     * posts data to api and get response status code.
     * @param {string} path - url path
     * @param {any} data
     * @returns {Observable<any>}
     */
    postDataAndGetResponseStatusWithoutCatchError( path: string, data: any ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( requestOptions => {
                return this.http.post<any>( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions ).pipe(
                    map( ( response: HttpResponse<any> ) => response.status )
                );
            } )
        );
    }

    /**
     * post data to api and get response status code.
     * @param {string} path - url path
     * @param {any} data
     * @returns {Observable<number>}
     */
    postDataAndGetResponseStatusWithoutJwt( path: string, data: any ): Observable<number> {
        const correlationId = this.getCorrelationId();
        return this.http.post( this.getBaseApiUrl() + path, JSON.stringify( data ),
                    this.generateRequestOptions( apiRequestHeader.contentType, correlationId ) ).pipe(
            map( ( response: any ) => response.status ),
            catchError( response => this.handleError( response, correlationId ) )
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
                    map( ( response: any ) => this.extractBody(response) ),
                    catchError( response => this.handleError( response, correlationId ) )
                );
            } )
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
                    catchError( response => this.handleError( response, correlationId ) )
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
                    catchError( response => this.handleError( response, correlationId ) )
                );
            } )
        );
    }

    /**
     * Send request by DELETE method and parse response to json.
     * @param {string} path - API url path.
     * @return {Observable<any>}
     */
    deleteData(path: string): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( requestOptions => {
                return this.http.delete<any>( this.getBaseApiUrl() + path, requestOptions ).pipe(
                    map( this.extractResult ),
                    catchError( response => this.handleError( response, correlationId ) )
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
                    this.generateRequestOptions( apiRequestHeader.contentType, correlationId ) ).pipe(
                map( this.extractResult ),
                catchError( response => this.handleError( response, correlationId ) )
        );
    }

    /**
     * Send request by POST method without JWT and parse response to json.
     * @param {string} path - API url path.
     * @param {any} data.
     * @return {Observable<any>}
     */
    postDataAndExtractDataWithoutJwt( path: string, data: any ): Observable<any> {
        const correlationId = this.getCorrelationId();
        return this.http.post<any>( this.getBaseApiUrl() + path, JSON.stringify( data ),
                    this.generateRequestOptions( apiRequestHeader.contentType, correlationId ) ).pipe(
                map( this.extractBody ),
                catchError( response => this.handleError( response, correlationId ) )
        );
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

    /**
     * Send request by GET method and parse response to json.
     * @param {string} path - API url path.
     * @return {Observable<any>}
     */
    getMockData(path: string): Observable<any> {
        const correlationId = uuid.v4();
        return this.jwtService.generateRequestOptions(correlationId).pipe(
            mergeMap( ( requestOptions: any ) => {
                return this.http.get<any>( this.getMockBaseApiUrl() + path, requestOptions ).pipe(
                    map( this.extractBody ),
                    catchError( response => this.handleError( response, correlationId ) )
                );
            } )
        )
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
    getMockBaseApiUrl(): string {
        // Safe guard for environments where mockApiUrl might not be defined
        // (e.g., when environment files are generated from AWS Secrets Manager)
        return (env as any).mockApiUrl || '';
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

    private generateRequestOptions( contentType: string, correlationId: string ): any {
        let headerList: HttpHeaders = new HttpHeaders({
            'X-Correlation-ID': correlationId,
            'Content-Type': contentType
        });
        return { headers: headerList, observe: 'response' };
    }

    private generateRequestOptionsByHeaders( headerList: HttpHeaders ): any {
        return { headers: headerList, observe: 'response' };
    }

    private generateRequestHeaderWithOtpToken( headerList: HttpHeaders , otpToken: string ): any {
        let headers: HttpHeaders = headerList.append('X-Otp-token', otpToken);
        return { headers, observe: 'response' };
    }

    private getCorrelationId(): string {
        return uuid.v4();
    }
}
