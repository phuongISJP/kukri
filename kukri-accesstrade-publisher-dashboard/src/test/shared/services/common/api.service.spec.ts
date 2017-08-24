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
                spyOn( underTest, 'getBaseUrl' ).and.returnValue( baseApiUrl );
            } ) );

    it( 'Method getData: Result Should be defined ', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions );
        let expectedResult = { data: 'json data json data' };
        responseMock[ 'json' ] = () => expectedResult;
        spyOn( Http.prototype, 'get' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.getData( urlPath ).subscribe( actualResult => {

            // then
            expect( Http.prototype.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );

    } );

    it( 'Method getData: When error occurred it Should catch error', () => {

        //given
        spyOn( Http.prototype, 'get' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.callThrough();
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error );
            }
        );

        // when
        underTest.getData( urlPath ).subscribe(
            value => {
            },
            error => {
            }
        );

        // then
        expect( Http.prototype.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method getBinaryFileData: Should call other functions with right parameters when get binary Response ', () => {

        // given
        let fileName: string = 'test';
        let fileExtension: string = 'xls';
        let expectedResponse: Response = new Response( new ResponseOptions );
        let expectedResponseType: number = 3;

        spyOn( FileService.prototype, 'downloadBinaryFile' );
        spyOn( Http.prototype, 'get' ).and.returnValue( Observable.of( expectedResponse ) );
        spyOn( underTest, 'handleError' ).and.callThrough();

        // when
        underTest.getBinaryFileData( urlPath, fileName, fileExtension ).subscribe();

        // then
        expect( FileService.prototype.downloadBinaryFile ).toHaveBeenCalledWith( expectedResponse, fileName, fileExtension );
        expect( Http.prototype.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
        expect( expectedRequestOptions.responseType ).toEqual( expectedResponseType );

    } );

    it( 'Method getBinaryFileData: Should catch error when error occurred', () => {

        // given
        spyOn( Http.prototype, 'get' ).and.callThrough();
        spyOn( FileService.prototype, 'downloadBinaryFile' );
        spyOn( underTest, 'handleError' ).and.callThrough();
        spyOn( Router.prototype, 'navigate' );

        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error );
            }
        );

        // when
        underTest.getBinaryFileData( urlPath, 'filename', 'xls' ).subscribe(
            value => {
            },
            error => {
            }
        );

        // then
        expect( FileService.prototype.downloadBinaryFile ).not.toHaveBeenCalled();
        expect( Http.prototype.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
        expect( Router.prototype.navigate ).not.toHaveBeenCalled();
    } );

    it( 'Method postDataAndExtractData: After Posting data, it Should parse received response data to json', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        let expectedJson = { data: 'json data json json json' };
        responseMock[ 'json' ] = () => expectedJson;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractData( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actual ).toEqual( expectedJson );
        } );
    } );

    it( 'Method postDataAndExtractData: Parse failed it will throw error message ', () => {

        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        spyOn( Http.prototype, 'post' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.callThrough();
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error );
            }
        );

        // when
        underTest.postDataAndExtractData( urlPath, dataInput ).subscribe(
            result => {
            },
            error => {
            }
        );

        // then
        expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();

    } );

    it( 'Method postDataAndExtractDataWithStatus: Should return Response Json data and status with status OK', () => {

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
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractDataWithStatus( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( actual ).toEqual( expected );
        } );

        expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );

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
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractDataWithStatus( urlPath, dataInput ).subscribe( actualResult => {
            // then
            expect( actualResult ).toEqual( expectedResult );
        } );
        expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
    } );

    it( 'Method postDataAndExtractDataWithStatus: When failed it will throw error message', () => {

        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let expectedErrorMessage = 'Error from Server';

        spyOn( Http.prototype, 'post' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.callThrough();
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( expectedErrorMessage ) )
            }
        );

        // when
        underTest.postDataAndExtractDataWithStatus( urlPath, dataInput ).subscribe(
            result => {
            },
            ( error: Error ) => {
            }
        );
        // then
        expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method postDataAndExtractResult: Should post data and return false if received Response status is not 200', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 222;
        let expected = false;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        // when
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe( actual => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actual ).toEqual( expected );
        } );
    } );

    it( 'Method postDataAndExtractResult: Should post data and return true if received Response status is  200', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 200;
        let expected = true;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actual ).toEqual( expected );
        } );
    } );

    it( 'Method postDataAndExtractResult: When failed it will throw error message', () => {

        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( Http.prototype, 'post' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.callThrough();
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error );
            }
        );

        // when
        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe(
            result => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();

    } );

    it( 'Method postDataAndGetResponseStatus: Should return Response status code', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 333;
        let expected = 333;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndGetResponseStatus( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actual ).toEqual( expected );
        } );
    } );

    it( 'Method putDataAndExtractData: Should parse received response data to json after Putting data', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        let expectedJson = { data: 'json data json json json' };
        responseMock[ 'json' ] = () => expectedJson;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.putDataAndExtractData( urlPath, dataInput ).subscribe(
            actual => {

                // then
                expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
                expect( actual ).toEqual( expectedJson )
            }
        )

    } );

    it( 'Method putDataAndExtractData: Parse failed it will throw error message ', () => {

        // given
        spyOn( Http.prototype, 'put' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.callThrough();
        let jsonStringifiedData: any = '"data"';
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error );
            }
        );

        // when
        underTest.putDataAndExtractData( urlPath, 'data' ).subscribe(
            result => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method putDataAndExtractResult: Send send data using PUT method then return true if Response status is 200', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';
        let expectedResult: boolean = true;

        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe( actualResult => {

            // then
            expect( actualResult ).toEqual( expectedResult );
        } );
        expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
    } );


    it( 'Method putDataAndExtractResult: Send send data using PUT method then return false if Response status is not 200', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 201;
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';
        let expected: boolean = false;

        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( actual ).toEqual( expected );
        } );
        expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
    } );

    it( 'Method putDataAndExtractResult: Fail will throw error', () => {

        // given
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( Http.prototype, 'put' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.callThrough();
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error );
            }
        );

        // when
        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe(
            result => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method putFormDataAndExtractResult: Should return true if received response data status is 200 ', () => {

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
        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );
        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );

        // when
        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe( actual => {
            // then
            expect( actual ).toBe( expected );
        } );
        expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );

    } );

    it( 'Method putFormDataAndExtractResult: Should return false if received response data status is not 200', () => {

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

        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );
        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );

        // when
        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe( actual => {

            // then
            expect( actual ).toBe( expected );
        } );
        expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );
    } );

    it( 'Method putFormDataAndExtractResult: When failed it will throw error message', () => {

        // given
        let formDataMock = new FormData();
        let headerMock = new Headers();
        let expectedErrorMessage = 'Error from Server';
        let packetHeader = {};
        packetHeader[ 'headers' ] = headerMock;
        let expectedRequestOptionsParameter = new RequestOptions( packetHeader );

        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );
        spyOn( Http.prototype, 'put' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.callThrough();
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( expectedErrorMessage ) );
            }
        );

        // when
        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe(
            result => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method deleteData: Should return true if received response data status is 200', () => {

        // given
        let responseMock = {
            data: 'data',
            status: 200
        };
        let expected = true;

        spyOn( Http.prototype, 'delete' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.deleteData( urlPath ).subscribe( actual => {

            // then
            expect( actual ).toBe( expected );
        } );
    } );

    it( 'Method deleteData: Should return false if received response data status is not 200', () => {

        // given
        let responseMock = {
            data: 'data',
            status: 220
        };
        let expected = false;

        // when
        spyOn( Http.prototype, 'delete' ).and.returnValue( Observable.of( responseMock ) );

        // then
        underTest.deleteData( urlPath ).subscribe( actual => {
            expect( actual ).toBe( expected );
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
        headerList.append( 'Content-Type', 'application/json' );
        let expectedHeaderRequestOption = new RequestOptions( { headers: headerList } );

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractResultWithoutJwt( urlPath, dataInput ).subscribe( ( actualResult ) => {

            // then
            expect( actualResult ).toBe( expectedResult );
        } );
        expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedHeaderRequestOption );
    } );

    it( 'Method postDataAndExtractResultWithoutJwt: post data without Authentication and return false if Response status is not 200', () => {

        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock.status = 201;
        let expectedResult = false;
        let headerList: Headers = new Headers;
        headerList.append( 'Content-Type', 'application/json' );
        let expectedHeaderRequestOption = new RequestOptions( { headers: headerList } );

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractResultWithoutJwt( urlPath, dataInput ).subscribe( ( actualResult ) => {

            // then
            expect( actualResult ).toBe( expectedResult );
        } );
        expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedHeaderRequestOption );
    } );

    it( 'Method handleError: Should use function router.navigate if received Response status is 400', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 400;
        let expectedParameter = [ '/sign-in' ];

        spyOn( Router.prototype, 'navigate' );

        // when
        underTest.handleError( responseMock );

        // then
        expect( Router.prototype.navigate ).toHaveBeenCalledWith( expectedParameter );

    } );

    it( 'Method handleError: Should return error if received Response status is not 400', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 401;
        let expectedResult = Observable.throw( new Error( 'Error from Server' ) );
        spyOn( Router.prototype, 'navigate' );

        // when
        let actualResult: ErrorObservable = underTest.handleError( responseMock );

        // then
        expect( actualResult ).toEqual( expectedResult );
        expect( Router.prototype.navigate ).not.toHaveBeenCalled();

    } );

    it( 'Method handleError: Should return given Error if received Response is a type of Error', () => {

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

    it( 'Method generateRequestOptions: Should return RequestOptions contains Content-type with given input value', () => {

        // given
        let contentTypeName = 'Content-Type';
        let contentTypeData = 'dump';

        // when
        let result = underTest.generateRequestOptions( contentTypeData ).headers.get( contentTypeName );

        // then
        expect( result ).toEqual( contentTypeData );
    } );

} );



