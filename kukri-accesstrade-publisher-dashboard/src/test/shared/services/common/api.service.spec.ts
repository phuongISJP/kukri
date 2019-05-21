import {
    Http,
    RequestOptions,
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
                StringService,
                JwtService,
                FileService,
                MomentService,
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
            [ StringService, JwtService, FileService, Http, MockBackend ],
            ( stringService: StringService,
              jwtService: JwtService,
              fileService: FileService,
              httpInjection: Http,
              mockBackendInjection: MockBackend ) => {

                expectedRequestOptions[ 'url' ] = 'url dump';
                expectedRequestOptions[ 'body' ] = 'body dump';
                mockBackend = mockBackendInjection;
                http = httpInjection;

                spyOn( JwtService.prototype, 'generateRequestOptions' ).and.returnValue( Observable.of( expectedRequestOptions ) );
                underTest = new ApiService( http, Router.prototype, jwtService, fileService );
                spyOn( underTest, 'getBaseApiUrl' ).and.returnValue( baseApiUrl );
            } ) );

    it( 'Method getData: SHOULD get the correct response WHEN no error occurs', () => {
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

    it( 'Method getData: SHOULD handle error WHEN error occurs', () => {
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

    it( 'Method getPlainText: SHOULD get the correct response WHEN no error occurs', () => {
        // given
        let expected = "plain text";
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock[ 'text' ] = () => expected;
        spyOn( http, 'get' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.getPlainText( urlPath ).subscribe( actual => {

            // then
            expect( http.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
            expect( actual ).toEqual( expected );
        } );
    } );

    it( 'Method getPlainTextWithoutJwt: SHOULD get the correct response WHEN no error occurs', () => {
        // given
        let expected = "plain text without jwt";
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock[ 'text' ] = () => expected;
        spyOn( http, 'get' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.getPlainTextWithoutJwt( urlPath ).subscribe( actual => {

            // then
            expect( http.get ).toHaveBeenCalledWith( expectedUrl );
            expect( actual ).toEqual( expected );
        } );
    } );

    it( 'Method getPlainText: SHOULD handle error WHEN error occurs', () => {
        //given
        spyOn( http, 'get' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error );
            }
        );

        // when
        underTest.getPlainText( urlPath ).subscribe(
            actual => {
            },
            error => {
            }
        );

        // then
        expect( http.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method getDataAndExtractDataWithoutJwt: SHOULD get the correct response without JWT token WHEN no error occurs', () => {
        // given
        let responseMock: Response = new Response( new ResponseOptions );
        let expectedJson = { data: 'json data' };
        responseMock[ 'json' ] = () => expectedJson;
        spyOn( http, 'get' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.getDataAndExtractDataWithoutJwt( urlPath ).subscribe( actual => {

            // then
            expect( http.get ).toHaveBeenCalledWith( expectedUrl );
            expect( actual ).toEqual( expectedJson );
        } );
    } );

    it( 'Method getDataAndExtractDataWithoutJwt: SHOULD handle error WHEN error occurs', () => {
        //given
        spyOn( http, 'get' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error );
            }
        );

        // when
        underTest.getDataAndExtractDataWithoutJwt( urlPath ).subscribe(
            actual => {}, error => {}
        );

        // then
        expect( http.get ).toHaveBeenCalledWith( expectedUrl );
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

    it( 'Method getBinaryFileData: SHOULD handle error WHEN error occurs', () => {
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

    it( 'Method postDataAndExtractData: SHOULD parse received response data to json WHEN no error occurs', () => {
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

    it( 'Method postDataAndExtractData: SHOULD handle error WHEN error occurs', () => {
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

    it( 'Method postDataAndExtractDataWithStatus: SHOULD return correct response with isStatusOk = true WHEN status is 200 OK', () => {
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

    it( 'Method postDataAndExtractDataWithStatus: SHOULD return correct response with isStatusOk = false WHEN status is not 200 OK', () => {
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

    it( 'Method postDataAndExtractDataWithStatus: SHOULD handle error WHEN error occurred', () => {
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

    it( 'Method postDataAndExtractResult: SHOULD post data and return false WHEN received response status is not 200 OK', () => {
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

    it( 'Method postDataAndExtractResult: SHOULD post data and return true WHEN received response status is 200 OK', () => {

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

    it( 'Method postDataAndExtractResult: SHOULD handle error WHEN error occurred', () => {
        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( http, 'post' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.callThrough();
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( 'error' ) );
            }
        );

        // when
        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe(
            actual => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( http.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method postDataAndGetResponseStatus: SHOULD return response status code WHEN called', () => {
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

    it( 'Method postDataAndGetResponseStatus: SHOULD handle error WHEN error occurs', () => {
        // given
        spyOn( http, 'post' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        let jsonStringifiedData: any = '"data"';
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( 'error' ) );
            }
        );

        // when
        underTest.postDataAndGetResponseStatus( urlPath, 'data' ).subscribe(
            actual => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( http.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method putDataAndExtractData: SHOULD parse received response data to json after Putting data WHEN no error occurs', () => {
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

    it( 'Method putDataAndExtractData: SHOULD handle error WHEN error occurs', () => {
        // given
        spyOn( http, 'put' ).and.callThrough();
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        let jsonStringifiedData: any = '"data"';
        mockBackend.connections.subscribe(
            ( connection: MockConnection ) => {
                connection.mockError( new Error( 'error' ) );
            }
        );

        // when
        underTest.putDataAndExtractData( urlPath, 'data' ).subscribe(
            actual => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( http.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method putDataAndExtractResult: SHOULD send data using PUT method then return true WHEN response status is 200 OK', () => {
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


    it( 'Method putDataAndExtractResult: SHOULD send data using PUT method then return false WHEN response status is not 200 OK', () => {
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

    it( 'Method putDataAndExtractResult: SHOULD handle error WHEN error occurs', () => {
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

    it( 'Method putFormDataAndExtractResult: SHOULD send PUT request and return true WHEN received response status is 200 OK', () => {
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

    it( 'Method putFormDataAndExtractResult: SHOULD send PUT request return false WHEN received response status is not 200 OK', () => {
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

    it( 'Method putFormDataAndExtractResult: SHOULD handle error WHEN error occurs', () => {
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

    it( 'Method deleteData: SHOULD send DELETE request and return true WHEN received response status is 200 OK', () => {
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

    it( 'Method deleteData: SHOULD send DELETE request and return false WHEN received response status is not 200 OK', () => {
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

    it( 'Method postDataAndExtractResultWithoutJwt: SHOULD post data without JWT token and return true WHEN response status is 200 OK', () => {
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

    it( 'Method postDataAndExtractResultWithoutJwt: SHOULD post data without JWT token and return false WHEN response status is not 200 OK', () => {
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

    it( 'Method postDataAndExtractTextWithoutJwt: SHOULD post data without JWT token and return correct response WHEN no error occurs', () => {
        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock[ 'text' ] = () => expected;
        let expected = "plain text";
        let headerList: Headers = new Headers();
        headerList.append( 'Content-Type', 'application/json' );
        let expectedHeaderRequestOption = new RequestOptions( { headers: headerList } );

        spyOn( http, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractTextWithoutJwt( urlPath, dataInput ).subscribe( ( actual ) => {

            // then
            expect( actual ).toBe( expected );
        } );
        expect( http.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedHeaderRequestOption );
        
        
        
        /*// given
        let expected = "plain text";
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock[ 'text' ] = () => expected;
        spyOn( http, 'get' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.getPlainText( urlPath ).subscribe( actual => {

            // then
            expect( http.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
            expect( actual ).toEqual( expected );
        } );*/
    } );

    it( 'Method handleError: SHOULD navigate to sign-in page WHEN received response status is 400 Bad Request', () => {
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

    it( 'Method handleError: SHOULD return error without navigating to the sign-in page WHEN received response status is not 400 Bad Request', () => {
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

    it( 'Method handleError: SHOULD return error without navigating to the sign-in page WHEN an error occurs', () => {
        // given
        let errorMock: Error = new Error( 'Custom error' );
        let expected = Observable.throw( errorMock );
        spyOn( Router.prototype, 'navigate' );

        // when
        let actual: ErrorObservable = underTest.handleError( errorMock );

        // then
        expect( actual ).toEqual( expected );
        expect( Router.prototype.navigate ).not.toHaveBeenCalled();
    } );
} );
