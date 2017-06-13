import { Injectable } from '@angular/core';
import {Http, RequestOptions, Response, Headers, ResponseContentType} from '@angular/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map'
import 'rxjs/Rx' ;
import { localStorageName, apiRequestHeader } from '../../constants';
import { StringService } from './string.service';
import { JwtService } from './jwt.service';
import { env } from '../../../../environments/environment';

@Injectable()
export class ApiService {

    constructor( private http: Http, private router: Router, private stringService: StringService, private jwtService: JwtService ) { }

    /**
     * Send request by GET method and parse response to json.
     * @param {string} API url path.
     * @return {Observable<any>}
     */
    getData( path: string ): Observable<any> {
        return this.jwtService.generateRequestOptions().flatMap(( requestOptions: RequestOptions ) => {
            return this.http.get( env.apiUrl + path, requestOptions )
                .map(( response: Response ) => this.extractData( response ))
                .catch( this.handleError );
        });
    }

    getBinaryFileData(path: string, fileName:string = "NoName", fileType: string = "application/vnd.ms-excel"){
        return this.jwtService.generateRequestOptions().flatMap(( requestOptions: RequestOptions ) => {
            requestOptions.responseType = ResponseContentType.Blob;
            return this.http.get( env.apiUrl + path, requestOptions )
                .map(( response: Response ) => this.downloadBinaryFile(response, fileName, fileType))
                .catch( this.handleError);
        });
    }

    downloadBinaryFile(data: Response, fileName: string = "NoName", fileType: string = "application/vnd.ms-excel"){
        let aTag = document.createElement("a");
        document.body.appendChild(aTag);
        let blob = new Blob([data.blob()], { type: fileType });
        let url = window.URL.createObjectURL(blob);
        aTag.href = url;
        aTag.download = fileName;
        aTag.click();
        window.URL.revokeObjectURL(url);
        aTag.remove();
    }

    /**
     * Send request by POST method and parse response to json.
     * @param {string} API url path.
     * @param {any} Data.
     * @return {Observable<any>}
     */
    postDataAndExtractData( path: string, data: any ): Observable<any> {
        return this.jwtService.generateRequestOptions().flatMap(( requestOptions: RequestOptions ) => {

            return this.http.post( env.apiUrl + path, JSON.stringify( data ), requestOptions )
                .map(( response: Response ) => this.extractData( response ))
                .catch( this.handleError );
        });
    }
    
    /**
     * Send request by POST method and parse response to json and check status.
     * @param {string} API url path.
     * @param {any} Data.
     * @return {Observable<any>}
     */
    postDataAndExtractDataWithStatus( path: string, data: any ): Observable<any> {
        return this.jwtService.generateRequestOptions().flatMap(( requestOptions: RequestOptions ) => {

            return this.http.post( env.apiUrl + path, JSON.stringify( data ), requestOptions )
                .map(( response: Response ) => this.extractDataWithStatus( response ))
                .catch( this.handleError );
        });
    }

    /**
     * Send request by POST method and check response status.
     * @param {string} API url path.
     * @param {any} Data.
     * @return {Observable<boolean>}
     */
    postDataAndExtractResult( path: string, data: any ): Observable<boolean> {
        return this.jwtService.generateRequestOptions().flatMap(( requestOptions: RequestOptions ) => {

            return this.http.post( env.apiUrl + path, JSON.stringify( data ), requestOptions )
                .map(( response: Response ) => this.extractResult( response ))
                .catch( this.handleError );
        });
    }

    /**
     * Send request by PUT method and parse response to json.
     * @param {string} API url path.
     * @param {any} Data.
     * @return {Observable<any>}
     */
    putDataAndExtractData( path: string, data: any ): Observable<any> {
        return this.jwtService.generateRequestOptions().flatMap(( requestOptions: RequestOptions ) => {

            return this.http.put( env.apiUrl + path, JSON.stringify( data ), requestOptions )
                .map(( response: Response ) => this.extractData( response ))
                .catch( this.handleError );
        });
    }

    /**
     * Send request by PUT method and check response status.
     * @param {string} API url path.
     * @param {any} Data.
     * @return {Observable<boolean>}
     */
    putDataAndExtractResult( path: string, data: any ): Observable<boolean> {
        return this.jwtService.generateRequestOptions().flatMap(( requestOptions: RequestOptions ) => {

            return this.http.put( env.apiUrl + path, JSON.stringify( data ), requestOptions )
                .map(( response: Response ) => this.extractResult( response ))
                .catch( this.handleError );
        });
    }
    
    /**
     * Send a request with multipart/form-data by PUT method and check response status.
     * @param {string} API url path
     * @param {FormData} Form data
     * @return {Observable<boolean>}
     */
    putFormDataAndExtractResult(path:string, formData: FormData): Observable<boolean> {
        return this.jwtService.generateAuthorizationHeader().flatMap(( headerList: Headers ) => {
            
            return this.http.put(env.apiUrl + path, formData, this.generateRequestOptionsByHeaders(headerList)).map(this.extractResult).catch(this.handleError);
        });
    }

    /**
     * Send request by DELETE method and parse response to json.
     * @param {string} API url path.
     * @return {Observable<any>}
     */
    deleteData( path: string ): Observable<boolean> {
        return this.jwtService.generateRequestOptions().flatMap(( requestOptions: RequestOptions ) => {

            return this.http.delete( env.apiUrl + path, requestOptions )
                .map(( response: Response ) => this.extractResult( response ))
                .catch( this.handleError );
        });
    }

    /**
     * Send request by POST method without JWT and check response status.
     * @param {string} API url path.
     * @param {any} Data.
     * @return {Observable<any>}
     */
    postDataAndExtractResultWithoutJwt( path: string, data: any ): Observable<boolean> {
        return this.http.post( env.apiUrl + path, JSON.stringify( data ), 
                this.generateRequestOptions(apiRequestHeader.contentType) )
            .map(( response: Response ) => this.extractResult( response ))
            .catch( this.handleError );
    }
    
    private extractResult( response: Response ) {
        return response.status == 200;
    }

    private extractData( response: Response ) {
        return response.json();
    }

    private extractDataWithStatus( response: Response ) {
        return {
            data: this.extractData( response ),
            isStatusOk: this.extractResult( response )
        };
    }
    
    private handleError( response: Response | any ) {

        if ( response.status == 400 ) {
            this.router.navigate( ['/sign-in'] );
        }

        return Observable.throw( null );
    }

    private generateRequestOptions(contentType: string): RequestOptions {
        let headerList: Headers = new Headers();
        headerList.append( 'Content-Type', contentType );

        return new RequestOptions( { headers: headerList });
    }
    
    private generateRequestOptionsByHeaders(headerList: Headers): RequestOptions {
        return new RequestOptions( { headers: headerList });
    }
}