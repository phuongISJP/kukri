import { Injectable } from '@angular/core';
import {
    Headers,
    Http,
    RequestOptions,
    Response,
    ResponseContentType
} from '@angular/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map';
import 'rxjs/Rx';
import { apiRequestHeader } from '../../constants';

import { env } from '../../../../environments/environment';
import { JwtService } from "./jwt.service";
import { FileService } from "./file.service";
import { ErrorLogService } from "../logs/error-log.service";

@Injectable()
export class ApiService {

    constructor( private http: Http,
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
    getData( path: string ): Observable<any> {
        return this.get( path, this.extractToJson )
            .catch( ( error ) => this.handleError( error ) )
            .finally( () => this.errorLogService.checkingAndCommitLogStorageByInterval() );
    }

    /**
     * Send request by GET method and receives response as text.
     * @param {string} path - API url path.
     * @return {Observable<any>}
     */
    getPlainText( path: string ): Observable<any> {
        return this.get(path, this.extractToText) .catch( ( error ) => this.handleError( error ) );
    }

    /**
     * Send request by GET method without JWT and parse response to json.
     * @param {string} path - API url path.
     * @return {Observable<any>}
     */
    getDataAndExtractDataWithoutJwt( path: string ): Observable<any> {
        return this.http.get( this.getBaseApiUrl() + path )
            .map( ( response: Response ) => this.extractToJson( response ) )
            .catch( ( error ) => this.handleError( error ) );
    }

    /**
     *
     * @param {string} path - API url path.
     * @param {string} fileName - name of file when download
     * @param {string} fileType - type of file when download
     * @returns {Observable<any>}
     */
    getBinaryFileData( path: string, fileName: string, fileType: string ): Observable<any> {
        return this.jwtService.generateRequestOptions().flatMap( ( requestOptions: RequestOptions ) => {
            requestOptions.responseType = ResponseContentType.Blob;
            return this.http.get( this.getBaseApiUrl() + path, requestOptions )
                .map( ( response: Response ) => this.fileService.downloadBinaryFile( response, fileName, fileType ) )
                .catch( ( error ) => this.handleError( error ) );
        } );
    }

    /**
     * Send request by POST method and parse response to json.
     * @param {string} path API url path.
     * @param {any} data.
     * @return {Observable<any>}
     */
    postDataAndExtractData( path: string, data: any ): Observable<any> {
        return this.jwtService.generateRequestOptions().flatMap( ( requestOptions: RequestOptions ) => {

            return this.http.post( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions )
                .map( ( response: Response ) => this.extractToJson( response ) )
                .catch( ( error ) => this.handleError( error ) );
        } );
    }

    /**
     * Send request by POST method and parse response to json and check status.
     * @param {string} path - API url path.
     * @param {any} data.
     * @return {Observable<any>}
     */
    postDataAndExtractDataWithStatus( path: string, data: any ): Observable<any> {
        return this.jwtService.generateRequestOptions().flatMap( ( requestOptions: RequestOptions ) => {

            return this.http.post( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions )
                .map( ( response: Response ) => ( this.extractDataWithStatus( response )) )
                .catch( ( error ) => this.handleError( error ) );
        } );
    }

    /**
     * Send request by POST method and check response status.
     * @param {string} path - API url path.
     * @param {any} data.
     * @return {Observable<boolean>}
     */
    postDataAndExtractResult( path: string, data: any ): Observable<boolean> {
        return this.jwtService.generateRequestOptions().flatMap( ( requestOptions: RequestOptions ) => {

            return this.http.post( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions )
                .map( ( response: Response ) => (this.extractResult( response )) )
                .catch( ( error ) => this.handleError( error ) );
        } );
    }

    /**
     * post data to api and get response status code.
     * @param {string} path - url path
     * @param {any} data
     * @returns {Observable<number>}
     */
    postDataAndGetResponseStatus( path: string, data: any ): Observable<number> {
        return this.jwtService.generateRequestOptions().flatMap( ( requestOptions: RequestOptions ) => {

            return this.http.post( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions )
                .map( ( response: Response ) => ( response.status ) )
                .catch( ( error ) => this.handleError( error ) );
        } );
    }

    /**
     * posts data to api and get response status code.
     * @param {string} path - url path
     * @param {any} data
     * @returns {Observable<number>}
     */
    postDataAndGetResponseStatusWithoutCatchError( path: string, data: any ): Observable<number> {
        return this.jwtService.generateRequestOptions().flatMap( ( requestOptions: RequestOptions ) => {

            return this.http.post( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions )
                .map( ( response: Response ) => ( response.status ) );
        } );
    }

    /**
     * post data to api and get response status code.
     * @param {string} path - url path
     * @param {any} data
     * @returns {Observable<number>}
     */
    postDataAndGetResponseStatusWithoutJwt( path: string, data: any ): Observable<number> {
        return this.http.post( this.getBaseApiUrl() + path, JSON.stringify( data ),
                this.generateRequestOptions( apiRequestHeader.contentType ) )
                .map( ( response: Response ) => ( response.status ) )
                .catch( this.handleErrorForResponse );
    }

    /**
     * Send request by PUT method and parse response to json.
     * @param {string} path - API url path.
     * @param {any} data.
     * @return {Observable<any>}
     */
    putDataAndExtractData( path: string, data: any ): Observable<any> {
        return this.jwtService.generateRequestOptions().flatMap( ( requestOptions: RequestOptions ) => {

            return this.http.put( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions )
                .map( ( response: Response ) => this.extractToJson( response ) )
                .catch( ( error ) => this.handleError( error ) );
        } );
    }

    /**
     * Send request by PUT method and check response status.
     * @param {string} path - API url path.
     * @param {any} data.
     * @return {Observable<boolean>}
     */
    putDataAndExtractResult( path: string, data: any ): Observable<boolean> {
        return this.jwtService.generateRequestOptions().flatMap( ( requestOptions: RequestOptions ) => {

            return this.http.put( this.getBaseApiUrl() + path, JSON.stringify( data ), requestOptions )
                .map( ( response: Response ) => this.extractResult( response ) )
                .catch( ( error ) => this.handleError( error ) );
        } );
    }

    /**
     * Send a request with multipart/form-data by PUT method and check response status.
     * @param {string} path - API url path
     * @param {FormData} formData
     * @return {Observable<boolean>}
     */
    putFormDataAndExtractResult( path: string, formData: FormData ): Observable<boolean> {
        return this.jwtService.generateAuthorizationHeader().flatMap( ( headerList: Headers ) => {
            return this.http.put( this.getBaseApiUrl() + path, formData, this.generateRequestOptionsByHeaders( headerList ) )
                .map( this.extractResult )
                .catch( ( error ) => this.handleError( error ) );
        } );
    }

    /**
     * Send request by DELETE method and parse response to json.
     * @param {string} path - API url path.
     * @return {Observable<any>}
     */
    deleteData( path: string ): Observable<boolean> {
        return this.jwtService.generateRequestOptions().flatMap( ( requestOptions: RequestOptions ) => {

            return this.http.delete( this.getBaseApiUrl() + path, requestOptions )
                .map( ( response: Response ) => this.extractResult( response ) )
                .catch( ( error ) => this.handleError( error ) );
        } );
    }

    /**
     * Send request by POST method without JWT and check response status.
     * @param {string} path - API url path.
     * @param {any} data.
     * @return {Observable<any>}
     */
    postDataAndExtractResultWithoutJwt( path: string, data: any ): Observable<boolean> {
        return this.http.post( this.getBaseApiUrl() + path, JSON.stringify( data ),
            this.generateRequestOptions( apiRequestHeader.contentType ) )
            .map( ( response: Response ) => this.extractResult( response ) )
            .catch( ( error ) => this.handleError( error ) );
    }

    /**
     * Send request by POST method without JWT and receives response as text.
     * @param {string} path - API url path.
     * @param {any} data.
     * @return {Observable<any>}
     */
    postDataAndExtractJsonWithoutJwt( path: string, data: any ): Observable<any> {
        return this.http.post( this.getBaseApiUrl() + path, JSON.stringify( data ),
            this.generateRequestOptions( apiRequestHeader.contentType ) )
            .map( ( response: Response ) => this.extractToJson( response ) )
            .catch( ( error ) => this.handleError( error ) );
    }

    /**
     * Made public for testing.
     */
    handleError( response: any ) {
        if ( response.status == 400 ) {
            this.router.navigate( ['/sign-in'] );
        }

        if ( response instanceof Error ) {
            this.errorLogService.handleErrorLog( response.stack );
            return Observable.throw( response );
        }
        this.errorLogService.handleErrorLog( response.toString() );

        return Observable.throw( new Error( response.toString() ) );
    }

    /**
     * Made public for testing.
     */
    handleErrorForResponse( response: Response | any ) {
        return Observable.throw( response );
    }

    /**
     * Made public for testing.
     */
    getBaseApiUrl(): string {
        return env.apiUrl;
    }

    private extractResult( response: Response ) {
        return response.status == 200;
    }

    private extractToJson( response: Response ) {
        return response.json();
    }

    private extractToText( response: Response ) {
        return response.text();
    }

    private extractDataWithStatus( response: Response ) {
        return {
            data: this.extractToJson( response ),
            isStatusOk: this.extractResult( response )
        };
    }

    private generateRequestOptions( contentType: string ): RequestOptions {
        let headerList: Headers = new Headers();
        headerList.append( 'Content-Type', contentType );

        return new RequestOptions( { headers: headerList } );
    }

    private generateRequestOptionsByHeaders( headerList: Headers ): RequestOptions {
        return new RequestOptions( { headers: headerList } );
    }

    private get( path: string, parse: ( response: Response ) => any ): Observable<any> {
        return this.jwtService.generateRequestOptions().flatMap( ( requestOptions: RequestOptions ) => {
            return this.http.get( this.getBaseApiUrl() + path, requestOptions )
                .map( ( response: Response ) => parse( response ) )
                 .catch( ( error ) => this.handleError( error ) );
        } );
    }
}