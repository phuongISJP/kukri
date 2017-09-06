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
import { inject, TestBed } from '@angular/core/testing';
import { MockBackend, MockConnection } from '@angular/http/testing';
import { ErrorObservable } from 'rxjs/observable/ErrorObservable';


describe( 'Test ApiService: ', () => {
    const expectedRequestOptions: RequestOptions = new RequestOptions();
    const urlPath = 'urlPath';
    const baseApiUrl = 'baseApiUrl/';
    const expectedUrl = 'baseApiUrl/urlPath';

    let underTest: ApiService;

    let mockBackend: MockBackend;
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
                { provide: Observable },
                BaseRequestOptions,
                MockBackend,
                {
                    provide: Http, useFactory: ( backend, options ) => {
                    return new Http( backend, options );
                }, deps: [ MockBackend, BaseRequestOptions ]
                }
            ]
        } );
    } );

    beforeEach(
        inject(
            [ Router, StringService, JwtService, FileService, Http, MockBackend ],
            ( router: Router,
              stringService: StringService,
              jwtService: JwtService,
              fileService: FileService,
              httpInjection: Http,
              mockBackendInjection: MockBackend ) => {

                expectedRequestOptions[ 'url' ] = 'url dump';
                expectedRequestOptions[ 'body' ] = 'body dump';
                mockBackend = mockBackendInjection;
                http = httpInjection;

                spyOn( JwtService.prototype, 'generateRequestOptions' ).and.returnValue( Observable.of( expectedRequestOptions ) );
                underTest = new ApiService( http, router, stringService, jwtService, fileService );
                spyOn( underTest, 'getBaseApiUrl' ).and.returnValue( baseApiUrl );
            } ) );

    it( 'Method getData: SHOULD get the correct Response WHEN called', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions );
        let expectedJson = { data: 'json data json data' };
        responseMock[ 'json' ] = () => expectedJson;
        spyOn( http, 'get' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.getData( urlPath ).subscribe( actual => {

            // then
            expect( http.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
            expect( actual ).toEqual( expectedJson );
        } );

    } );

    it( 'Method getData: SHOULD catch error WHEN have any error occurred', () => {

        //given
        spyOn( http, 'get' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error );
            }
        );

        // when
        underTest.getData( urlPath ).subscribe(
            actual => {
            },
            error => {
            }
        );

        // then
        expect( http.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method getBinaryFileData: SHOULD call other functions with right parameters WHEN get binary Response ', () => {

        // given
        let fileName: string = 'test';
        let fileExtension: string = 'xls';
        let expectedResponse: Response = new Response( new ResponseOptions );
        let expectedResponseType: number = 3;

        spyOn( FileService.prototype, 'downloadBinaryFile' );
        spyOn( http, 'get' ).and.returnValue( Observable.of( expectedResponse ) );
        spyOn( underTest, 'handleError' ).and.returnValue( {} );

        // when
        underTest.getBinaryFileData( urlPath, fileName, fileExtension ).subscribe();

        // then
        expect( FileService.prototype.downloadBinaryFile ).toHaveBeenCalledWith( expectedResponse, fileName, fileExtension );
        expect( http.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
        expect( expectedRequestOptions.responseType ).toEqual( expectedResponseType );

    } );

    it( 'Method getBinaryFileData: SHOULD catch error WHEN have any error occurred', () => {

        // given
        spyOn( http, 'get' ).and.callThrough();
        spyOn( FileService.prototype, 'downloadBinaryFile' );
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        spyOn( Router.prototype, 'navigate' );

        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error );
            }
        );

        // when
        underTest.getBinaryFileData( urlPath, 'filename', 'xls' ).subscribe(
            actual => {
            },
            error => {
            }
        );

        // then
        expect( FileService.prototype.downloadBinaryFile ).not.toHaveBeenCalled();
        expect( http.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
        expect( Router.prototype.navigate ).not.toHaveBeenCalled();
    } );

    it( 'Method postDataAndExtractData: SHOULD parse received response data to json WHEN called', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        let expectedJson = { data: 'json data json json json' };
        responseMock[ 'json' ] = () => expectedJson;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        spyOn( http, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractData( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( http.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actual ).toEqual( expectedJson );
        } );
    } );

    it( 'Method postDataAndExtractData: SHOULD catch error WHEN have any error occurred', () => {

        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        spyOn( http, 'post' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error );
            }
        );

        // when
        underTest.postDataAndExtractData( urlPath, dataInput ).subscribe(
            actual => {
            },
            error => {
            }
        );

        // then
        expect( http.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();

    } );

    it( 'Method postDataAndExtractDataWithStatus: SHOULD return Response Json data and status with status OK WHEN every is ok', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        let jsonData = { data: 'json data json json' };
        responseMock[ 'json' ] = () => jsonData;
        let expected = {
            data: jsonData,
            isStatusOk: true
        };
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        spyOn( http, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractDataWithStatus( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( actual ).toEqual( expected );
        } );

        expect( http.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );

    } );

    it( 'Method postDataAndExtractDataWithStatus: SHOULD return Response Json data and status with status is not OK', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 222;
        let expectedJsonData = { data: 'json data json json' };
        responseMock[ 'json' ] = () => expectedJsonData;
        let expectedResponse = {
            data: expectedJsonData,
            isStatusOk: false
        };
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        spyOn( http, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractDataWithStatus( urlPath, dataInput ).subscribe( actual => {
            // then
            expect( actual ).toEqual( expectedResponse );
        } );
        expect( http.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
    } );

    it( 'Method postDataAndExtractDataWithStatus: SHOULD throw error message WHEN error occurred', () => {

        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let expectedErrorMessage = 'Error from Server';

        spyOn( http, 'post' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( expectedErrorMessage ) )
            }
        );

        // when
        underTest.postDataAndExtractDataWithStatus( urlPath, dataInput ).subscribe(
            actual => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( http.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method postDataAndExtractResult: SHOULD post data and return false WHEN received Response status is not 200', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 222;
        let expected = false;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( http, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( actual ).toEqual( expected );
        } );
        expect( http.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
    } );

    it( 'Method postDataAndExtractResult: SHOULD post data and return true WHEN received Response status is  200', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 200;
        let expected = true;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        spyOn( http, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( http.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actual ).toEqual( expected );
        } );
    } );

    it( 'Method postDataAndExtractResult: SHOULD throw error message WHEN error occurred', () => {

        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( http, 'post' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        let expectedErrorMessage: string = 'have error';
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( expectedErrorMessage ) );
            }
        );

        // when
        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe(
            actual => {
            },
            ( error: Error ) => {
                console.log(error);
                // then
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
        expect( http.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();

    } );

    it( 'Method postDataAndGetResponseStatus: SHOULD return Response status code WHEN called', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 333;
        let expected = 333;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( http, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndGetResponseStatus( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( http.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actual ).toEqual( expected );
        } );
    } );

    it( 'Method putDataAndExtractData: SHOULD parse received response data to json after Putting data WHEN called', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        let expectedJson = { data: 'json data json json json' };
        responseMock[ 'json' ] = () => expectedJson;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( http, 'put' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.putDataAndExtractData( urlPath, dataInput ).subscribe(
            actual => {

                // then
                expect( http.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
                expect( actual ).toEqual( expectedJson )
            }
        )

    } );

    it( 'Method putDataAndExtractData: SHOULD throw error message WHEN error occurred', () => {

        // given
        spyOn( http, 'put' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        let jsonStringifiedData: any = '"data"';
        let expectedErrorMessage: string = 'have error';
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( expectedErrorMessage ) );
            }
        );

        // when
        underTest.putDataAndExtractData( urlPath, 'data' ).subscribe(
            actual => {
            },
            ( error: Error ) => {

                // then
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
        expect( http.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method putDataAndExtractResult: SHOULD send data using PUT method then return true WHEN Response status is 200', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';
        let expected: boolean = true;

        spyOn( http, 'put' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( actual ).toEqual( expected );
        } );
        expect( http.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
    } );


    it( 'Method putDataAndExtractResult: SHOULD send data using PUT method then return false WHEN Response status is not 200', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 201;
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';
        let expected: boolean = false;

        spyOn( http, 'put' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( actual ).toEqual( expected );
        } );
        expect( http.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
    } );

    it( 'Method putDataAndExtractResult: SHOULD throw error WHEN failed', () => {

        // given
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( http, 'put' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error );
            }
        );

        // when
        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe(
            actual => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( http.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method putFormDataAndExtractResult: SHOULD return true WHEN received response data status is 200 ', () => {

        // given
        let responseMock = {
            data: 'data',
            status: 200
        };
        let expected = true;
        let formDataMock = new FormData();
        let headerMock = new Headers();
        let packetHeader = {};
        packetHeader[ 'headers' ] = headerMock;
        let expectedRequestOptionsParameter = new RequestOptions( packetHeader );
        spyOn( http, 'put' ).and.returnValue( Observable.of( responseMock ) );
        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );

        // when
        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe( actual => {
            // then
            expect( actual ).toBe( expected );
        } );
        expect( http.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );

    } );

    it( 'Method putFormDataAndExtractResult: SHOULD return false WHEN received response data status is not 200', () => {

        // given
        let responseMock = {
            data: 'data',
            status: 202
        };
        let expected = false;
        let formDataMock = new FormData();
        let headerMock = new Headers();
        let packetHeader = {};
        packetHeader[ 'headers' ] = headerMock;
        let expectedRequestOptionsParameter = new RequestOptions( packetHeader );

        spyOn( http, 'put' ).and.returnValue( Observable.of( responseMock ) );
        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );

        // when
        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe( actual => {

            // then
            expect( actual ).toBe( expected );
        } );
        expect( http.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );
    } );

    it( 'Method putFormDataAndExtractResult: SHOULD throw error WHEN failed', () => {

        // given
        let formDataMock = new FormData();
        let headerMock = new Headers();
        let expectedErrorMessage = 'Error from Server';
        let packetHeader = {};
        packetHeader[ 'headers' ] = headerMock;
        let expectedRequestOptionsParameter = new RequestOptions( packetHeader );

        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );
        spyOn( http, 'put' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( expectedErrorMessage ) );
            }
        );

        // when
        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe(
            actual => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( http.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method deleteData: SHOULD return true WHEN received response data status is 200', () => {

        // given
        let responseMock = {
            data: 'data',
            status: 200
        };
        let expected = true;

        spyOn( http, 'delete' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.deleteData( urlPath ).subscribe( actual => {

            // then
            expect( actual ).toBe( expected );
        } );
    } );

    it( 'Method deleteData: SHOULD return false WHEN received response data status is not 200', () => {

        // given
        let responseMock = {
            data: 'data',
            status: 220
        };
        let expected = false;

        // when
        spyOn( http, 'delete' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.deleteData( urlPath ).subscribe( actual => {
            expect( actual ).toBe( expected );
        } );
    } );

    it( 'Method postDataAndExtractResultWithoutJwt: SHOULD post data without Authentication and return true WHEN Response status is 200', () => {

        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock.status = 200;
        let expected = true;
        let headerList: Headers = new Headers();
        headerList.append( 'Content-Type', 'application/json' );
        let expectedHeaderRequestOption = new RequestOptions( { headers: headerList } );

        spyOn( http, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractResultWithoutJwt( urlPath, dataInput ).subscribe( ( actual ) => {

            // then
            expect( actual ).toBe( expected );
        } );
        expect( http.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedHeaderRequestOption );
    } );

    it( 'Method postDataAndExtractResultWithoutJwt: SHOULD post data without Authentication and return false WHEN Response status is not 200', () => {

        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock.status = 201;
        let expected = false;
        let headerList: Headers = new Headers;
        headerList.append( 'Content-Type', 'application/json' );
        let expectedHeaderRequestOption = new RequestOptions( { headers: headerList } );

        spyOn( http, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractResultWithoutJwt( urlPath, dataInput ).subscribe( ( actual ) => {

            // then
            expect( actual ).toBe( expected );
        } );
        expect( http.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedHeaderRequestOption );
    } );

    it( 'Method handleError: SHOULD use function router.navigate WHEN received Response status is 400', () => {

        // given
        let responseOptions: ResponseOptions = new ResponseOptions( {
            status: 400
        } );
        let mockResponse: Response = new Response( responseOptions );
        let expectedParameter = [ '/sign-in' ];
        spyOn( Router.prototype, 'navigate' );
        let expectedError = Observable.throw( new Error( 'Error from Server' ) );

        // when
        let actual = underTest.handleError( mockResponse );

        // then
        expect( Router.prototype.navigate ).toHaveBeenCalledWith( expectedParameter );
        expect( actual ).toEqual( expectedError );

    } );

    it( 'Method handleError: SHOULD return error WHEN received Response status is not 400', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 401;
        let expected = Observable.throw( new Error( 'Error from Server' ) );
        spyOn( Router.prototype, 'navigate' );

        // when
        let actual: ErrorObservable = underTest.handleError( responseMock );

        // then
        expect( actual ).toEqual( expected );
        expect( Router.prototype.navigate ).not.toHaveBeenCalled();

    } );

    it( 'Method handleError: SHOULD return error WHEN received Response is error', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 401;
        let errorMock: Error = new Error( 'Custom error' );
        let expected = Observable.throw( errorMock );
        spyOn( Router.prototype, 'navigate' );

        // when
        let actual: ErrorObservable = underTest.handleError( errorMock );

        // then
        expect( actual ).toEqual( expected );
        expect( Router.prototype.navigate ).not.toHaveBeenCalled();

    } );

    it( 'Method handleError: SHOULD return given Error WHEN received Response is a type of Error', () => {

        // given
        let expectedErrorMessage: string = 'Have error from server';
        let errorMock: Error = new Error( expectedErrorMessage );

        spyOn( Router.prototype, 'navigate' );

        // when
        let actual: ErrorObservable = underTest.handleError( errorMock );

        // then
        expect( actual.error ).toEqual( errorMock );
        expect( Router.prototype.navigate ).not.toHaveBeenCalled();

    } );

} );



