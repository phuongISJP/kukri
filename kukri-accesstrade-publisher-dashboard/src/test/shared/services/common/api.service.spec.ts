import {
    Http,
    RequestOptions,
    ConnectionBackend,
    Response,
    ResponseOptions,
    Headers, BaseRequestOptions
} from '@angular/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map';
import 'rxjs/Rx' ;
import {
    StringService,
    JwtService,
    FileService,
    ApiService,
    MomentService
} from '../../../../../src/app/shared/services';
import { async, fakeAsync, inject, TestBed, tick } from '@angular/core/testing';
import { apiRequestHeader } from '../../../../app/shared/constants/api';
import contentType = apiRequestHeader.contentType;
import { ReflectiveInjector } from '@angular/core';
import { MockBackend, MockConnection } from '@angular/http/testing';


describe( 'Test ApiService: ', () => {
    const expectedRequestOptions: RequestOptions = new RequestOptions();
    const urlPath = 'urlPath';
    const baseApiUrl = 'baseApiUrl/';
    const expectedUrl = 'baseApiUrl/urlPath';

    let underTest: ApiService;

    let mockBackend;
    let lastConnection;
    let http: Http;
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router },
                StringService,
                JwtService,
                FileService,
                ConnectionBackend,
                { provide: RequestOptions },
                MomentService,
                { provide: Observable }
            ]
        } );
    } );

    beforeEach( inject( [ Router, StringService, JwtService, FileService ], ( router: Router, stringService: StringService, jwtService: JwtService, fileService: FileService ) => {
        expectedRequestOptions[ 'url' ] = 'url dump';
        expectedRequestOptions[ 'body' ] = 'body dump';

        let injector = ReflectiveInjector.resolveAndCreate( [
            BaseRequestOptions,
            MockBackend,
            {
                provide: Http, useFactory: ( backend, options ) => {
                return new Http( backend, options );
            }, deps: [ MockBackend, BaseRequestOptions ]
            } ] );
        mockBackend = injector.get( MockBackend );
        http = injector.get( Http );

        spyOn( JwtService.prototype, 'generateRequestOptions' ).and.returnValue( Observable.of( expectedRequestOptions ) );
        underTest = new ApiService( http, router, stringService, jwtService, fileService );
        spyOn( underTest, 'getBaseUrl' ).and.returnValue( baseApiUrl );
    } ) );

    it( 'Method getData: Result should be defined ', () => {
        // given
        let responseMock: Response = new Response( new ResponseOptions );
        let expectedResult = { data: 'json data json data' };
        responseMock[ 'json' ] = () => expectedResult;

        // when
        spyOn( Http.prototype, 'get' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.getData( urlPath ).subscribe( actualResult => {

            expect( Http.prototype.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );

    } );

    it( 'Method getData: When error occurred it should catch error', () => {
        //given
        let expectedErrorMessage: string = 'Have error';

        // when
        spyOn( Http.prototype, 'get' ).and.throwError( expectedErrorMessage );

        // then
        underTest.getData( urlPath ).subscribe(
            result => {
            },
            ( error: Error ) => {

                expect( Http.prototype.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
    } );

    it( 'Method getBinaryFileData: Result should be defined ', () => {
        // given
        let fileName: string = 'test';
        let fileExtension: string = 'xls';
        let expectedGetResult: Response = new Response( new ResponseOptions );
        let expectedResponseType: number = 3;

        // when
        spyOn( FileService.prototype, 'downloadBinaryFile' ).and.callFake( () => {
        } );
        spyOn( Http.prototype, 'get' ).and.returnValue( Observable.of( expectedGetResult ) );

        // then
        underTest.getBinaryFileData( urlPath, fileName, fileExtension ).subscribe( () => {

            expect( FileService.prototype.downloadBinaryFile ).toHaveBeenCalled();
            expect( FileService.prototype.downloadBinaryFile ).toHaveBeenCalledWith( expectedGetResult, fileName, fileExtension );
            expect( Http.prototype.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
            expect( expectedRequestOptions.responseType ).toEqual( expectedResponseType );
        } );
    } );

    it( 'Method getBinaryFileData: When error occurred it should catch error', () => {
        // given
        let expectedErrorMessage: string = 'Error from Server';

        // when
        spyOn( Http.prototype, 'get' ).and.callThrough();
        spyOn( FileService.prototype, 'downloadBinaryFile' );
        spyOn( underTest, 'handleError' ).and.callThrough();
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( 'have error' ) );
            }
        );

        // then
        underTest.getBinaryFileData( urlPath, 'filename', 'xls' ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
        expect( FileService.prototype.downloadBinaryFile ).not.toHaveBeenCalled();
        expect( Http.prototype.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method postDataAndExtractData: After Posting data, it should parse received response data to json', () => {
        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        let expectedResult = { data: 'json data json json json' };
        responseMock[ 'json' ] = () => expectedResult;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        // when
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.postDataAndExtractData( urlPath, dataInput ).subscribe( result => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( result ).toEqual( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractData: Parse failed it will throw error message ', () => {

        // given
        let expectedErrorMessage = 'Error from Server';
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        // when
        spyOn( Http.prototype, 'post' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.callThrough();
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( 'have error' ) );
            }
        );

        // then
        underTest.postDataAndExtractData( urlPath, dataInput ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
        expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();

    } );

    it( 'Method postDataAndExtractDataWithStatus: Should return Response Json data and status with status OK', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        let expectedJsonData = { data: 'json data json json' };
        responseMock[ 'json' ] = () => expectedJsonData;
        let expectedResult = {
            data: expectedJsonData,
            isStatusOk: true
        };
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        // when
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.postDataAndExtractDataWithStatus( urlPath, dataInput ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );

    } );

    it( 'Method postDataAndExtractDataWithStatus: Should return Response Json data and status with status is not OK', () => {
        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 222;
        let expectedJsonData = { data: 'json data json json' };
        responseMock[ 'json' ] = () => expectedJsonData;
        let expectedResult = {
            data: expectedJsonData,
            isStatusOk: false
        };
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        // when 
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.postDataAndExtractDataWithStatus( urlPath, dataInput ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractDataWithStatus: When failed it will throw error message', () => {

        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let expectedErrorMessage = 'Error from Server';

        // when
        spyOn( Http.prototype, 'post' ).and.throwError( expectedErrorMessage );

        // then
        underTest.postDataAndExtractDataWithStatus( urlPath, dataInput ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
    } );

    it( 'Method postDataAndExtractResult: Should post data and return false if received Response status is not 200', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 222;
        let expectedResult = false;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        // when
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractResult: Should post data and return true if received Response status is  200', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 200;
        let expectedResult = true;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        // when
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractResult: When failed it will throw error message', () => {

        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let expectedErrorMessage = 'Error from Server';

        // when
        spyOn( Http.prototype, 'post' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.callThrough();
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( 'have error' ) );
            }
        );

        // then
        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
        expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();

    } );

    it( 'Method postDataAndGetResponseStatus: Should return Response status code', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 333;
        let expectedResult = 333;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        // when
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.postDataAndGetResponseStatus( urlPath, dataInput ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method putDataAndExtractData: After Putting data, it should parse received response data to json', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        let expectedResult = { data: 'json data json json json' };
        responseMock[ 'json' ] = () => expectedResult;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        // when
        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.putDataAndExtractData( urlPath, dataInput ).subscribe(
            result => {
                expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
                expect( result ).toEqual( expectedResult )
            }
        )

    } );

    it( 'Method putDataAndExtractData: Parse failed it will throw error message ', () => {

        // given
        let expectedErrorMessage = 'Error from Server';

        // when
        spyOn( Http.prototype, 'put' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.callThrough();
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( 'have error' ) );
            }
        );

        // then
        underTest.putDataAndExtractData( urlPath, 'data' ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method putDataAndExtractResult: Send send data using PUT method then return true if Response status is 200', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';
        let expectedResult: boolean = true;

        // when
        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe( actualResult => {

            expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );


    it( 'Method putDataAndExtractResult: Send send data using PUT method then return false if Response status is not 200', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 201;
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';
        let expectedResult: boolean = false;

        // when
        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe( actualResult => {
            expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method putDataAndExtractResult: Fail will throw error', () => {

        // given
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';
        let expectedErrorMessage = 'Error from Server';

        // when
        spyOn( Http.prototype, 'put' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.callThrough();
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( 'have error' ) );
            }
        );

        // when
        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
        expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError).toHaveBeenCalled();
    } );

    it( 'Method putFormDataAndExtractResult: Should return true if received response data status is 200 ', () => {

        // given
        let responseMock = {
            data: 'data',
            status: 200
        };
        let expectedResult = true;
        let formDataMock = new FormData();
        let headerMock = new Headers();
        let packetHeader = {};
        packetHeader[ 'headers' ] = headerMock;
        let expectedRequestOptionsParameter = new RequestOptions( packetHeader );

        // when
        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );
        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );

        // then
        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe( result => {
            expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );
            expect( result ).toBe( expectedResult );
        } );

    } );

    it( 'Method putFormDataAndExtractResult: Should return false if received response data status is not 200', () => {

        // given
        let responseMock = {
            data: 'data',
            status: 202
        };
        let expectedResult = false;
        let formDataMock = new FormData();
        let headerMock = new Headers();
        let packetHeader = {};
        packetHeader[ 'headers' ] = headerMock;
        let expectedRequestOptionsParameter = new RequestOptions( packetHeader );

        // when
        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );
        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );

        // then
        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe( result => {
            expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );
            expect( result ).toBe( expectedResult );
        } );

    } );

    it( 'Method putFormDataAndExtractResult: When failed it will throw error message', () => {

        // given
        let formDataMock = new FormData();
        let headerMock = new Headers();
        let expectedErrorMessage = 'Error from Server';
        let packetHeader = {};
        packetHeader[ 'headers' ] = headerMock;
        let expectedRequestOptionsParameter = new RequestOptions( packetHeader );

        // when
        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );
        spyOn( Http.prototype, 'put' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.callThrough();
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( 'have error' ) );
            }
        );

        // then
        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
        expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method deleteData: Should return true if received response data status is 200', () => {

        // given
        let responseMock = {
            data: 'data',
            status: 200
        };
        let expectedResult = true;

        // when
        spyOn( Http.prototype, 'delete' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.deleteData( urlPath ).subscribe( actualResult => {
            expect( actualResult ).toBe( expectedResult );
        } );
    } );

    it( 'Method deleteData: Should return false if received response data status is not 200', () => {

        // given
        let responseMock = {
            data: 'data',
            status: 220
        };
        let expectedResult = false;

        // when
        spyOn( Http.prototype, 'delete' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.deleteData( urlPath ).subscribe( actualResult => {
            expect( actualResult ).toBe( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractResultWithoutJwt: Should post data without Authentication and return true if Response status is 200', () => {

        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock.status = 200;
        let expectedResult = true;
        let headerList: Headers = new Headers();
        headerList.append( 'Content-Type', contentType );
        let expectedHeaderRequestOption = new RequestOptions( { headers: headerList } );

        // when
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.postDataAndExtractResultWithoutJwt( urlPath, dataInput ).subscribe( ( actualResult ) => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedHeaderRequestOption );
            expect( actualResult ).toBe( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractResultWithoutJwt: post data without Authentication and return false if Response status is not 200', () => {

        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock.status = 201;
        let expectedResult = false;
        let headerList: Headers = new Headers;
        headerList.append( 'Content-Type', contentType );
        let expectedHeaderRequestOption = new RequestOptions( { headers: headerList } );

        // when
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.postDataAndExtractResultWithoutJwt( urlPath, dataInput ).subscribe( ( actualResult ) => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedHeaderRequestOption );
            expect( actualResult ).toBe( expectedResult );
        } );
    } );

    it( 'Method handleError: should use function router.navigate if received Response status is 400', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 400;

        // when
        spyOn( Router.prototype, 'navigate' ).and.callFake( () => {} );

        // then
        underTest.handleError( responseMock );
        expect( Router.prototype.navigate ).toHaveBeenCalled();

    } );

    it( 'Method handleError: should return error if received Response status is not 400', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 401;
        let expectedResult = Observable.throw( new Error( 'Error from Server' ) );
        let actualResult = underTest.handleError( responseMock );

        // when
        spyOn( Router.prototype, 'navigate' );

        // then
        expect( actualResult ).toEqual( expectedResult );
        expect( Router.prototype.navigate ).not.toHaveBeenCalled();

    } );

    it( 'Method generateRequestOptions: Should return RequestOptions contains Content-type with given input value', () => {

        // given
        let contentTypeName = 'Content-Type';
        let contentTypeData = 'dump';
        let result = underTest.generateRequestOptions( contentTypeData ).headers.get( contentTypeName );

        // then
        expect( result ).toEqual( contentTypeData );
    } );

} );



