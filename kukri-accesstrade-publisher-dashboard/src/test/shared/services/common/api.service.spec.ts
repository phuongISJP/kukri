import {
    BaseRequestOptions,
    Headers,
    Http,
    RequestOptions,
    Response,
    ResponseOptions
} from '@angular/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map';
import 'rxjs/Rx';
import {
    ApiService,
    ErrorLogService,
    FileService,
    JwtService,
    LocalStorageService,
    MomentService,
    StringService
} from '../../../../app/shared/services';
import { inject, TestBed } from '@angular/core/testing';
import { ErrorObservable } from "rxjs/observable/ErrorObservable";
import { Injector } from "@angular/core";

class MockRouter {
    navigate() {
    };
}

class MockHttp {

    get() { }
    post() { }
    put() { }
    delete() { }
}
describe( 'Test ApiService: ', () => {
    const expectedRequestOptions: RequestOptions = new RequestOptions();
    const urlPath = 'urlPath';
    const baseApiUrl = 'baseApiUrl/';
    const expectedUrl = 'baseApiUrl/urlPath';

    let underTest: ApiService;
    let mockHttp: MockHttp = new MockHttp();
    let mockRouter: MockRouter = new MockRouter();
    let mockJwtService: JwtService;
    let mockFileService: FileService;
    let mockErrorLogService: ErrorLogService;
    beforeEach( () => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };
        TestBed.configureTestingModule( {
            providers: [
                Injector,
                StringService,
                JwtService,
                FileService,
                MomentService,
                BaseRequestOptions,
                ErrorLogService,
                LocalStorageService,
                { provide: Http, useValue: mockHttp },
                { provide: Router, useValue: mockRouter },
            ]
        } );
    } );

    beforeEach( inject( [Http, Router, JwtService, StringService, FileService, ErrorLogService],
        ( http: Http,
          router: Router ) => {

            mockJwtService = JwtService.prototype;
            mockFileService = FileService.prototype;
            mockErrorLogService = ErrorLogService.prototype;
            expectedRequestOptions['url'] = 'url dump';
            expectedRequestOptions['body'] = 'body dump';

            underTest = new ApiService( http, router, mockJwtService, mockFileService, mockErrorLogService );
            spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( Observable.of( expectedRequestOptions ) );
            spyOn( underTest, 'getBaseApiUrl' ).and.returnValue( baseApiUrl );
        } ) );

    it( 'Method getData: SHOULD get the correct response WHEN no error occurs', () => {
        // given
        let responseMock: Response = new Response( new ResponseOptions );
        let expectedJson = { data: 'json data json data' };
        responseMock['json'] = () => expectedJson;
        spyOn( underTest, 'handleError' ).and.stub();
        spyOn( mockHttp, 'get' ).and.returnValue( Observable.of( responseMock ) );
        spyOn( mockErrorLogService, 'checkingAndCommitLogStorageByInterval' ).and.stub();

        // when
        underTest.getData( urlPath ).subscribe( actual => {

            // then
            expect( mockHttp.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
            expect( actual ).toEqual( expectedJson );
        } );
        expect( mockErrorLogService.checkingAndCommitLogStorageByInterval ).toHaveBeenCalled();
    } );

    it( 'Method getData: SHOULD handle error WHEN error occurs', () => {
        //given
        spyOn( mockHttp, 'get' ).and.returnValue(Observable.throw(new Error));
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        spyOn( mockErrorLogService, 'checkingAndCommitLogStorageByInterval' ).and.stub();

        // when
        underTest.getData( urlPath ).subscribe(
            actual => {
            },
            error => {
            }
        );

        // then
        expect( mockHttp.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
        expect( mockErrorLogService.checkingAndCommitLogStorageByInterval ).toHaveBeenCalled();
    } );

    it( 'Method getPlainText: SHOULD get the correct response WHEN no error occurs', () => {
        // given
        let expected = "plain text";
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock[ 'text' ] = () => expected;
        spyOn( mockHttp, 'get' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.getPlainText( urlPath ).subscribe( actual => {

            // then
            expect( mockHttp.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
            expect( actual ).toEqual( expected );
        } );
    } );

    it( 'Method getPlainText: SHOULD handle error WHEN error occurs', () => {
        //given
        spyOn( mockHttp, 'get' ).and.returnValue(Observable.throw(new Error));
        spyOn( underTest, 'handleError' ).and.returnValue( {} );

        // when
        underTest.getPlainText( urlPath ).subscribe(
            actual => {
            },
            error => {
            }
        );

        // then
        expect( mockHttp.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method getDataAndExtractDataWithoutJwt: SHOULD get the correct response without JWT token WHEN no error occurs', () => {
        // given
        let responseMock: Response = new Response( new ResponseOptions );
        let expectedJson = { data: 'json data' };
        responseMock[ 'json' ] = () => expectedJson;
        spyOn( mockHttp, 'get' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.getDataAndExtractDataWithoutJwt( urlPath ).subscribe( actual => {

            // then
            expect( mockHttp.get ).toHaveBeenCalledWith( expectedUrl );
            expect( actual ).toEqual( expectedJson );
        } );
    } );

    it( 'Method getDataAndExtractDataWithoutJwt: SHOULD handle error WHEN error occurs', () => {
        //given
        spyOn( mockHttp, 'get' ).and.returnValue(Observable.throw(new Error));
        spyOn( underTest, 'handleError' ).and.returnValue( {} );

        // when
        underTest.getDataAndExtractDataWithoutJwt( urlPath ).subscribe(
            actual => {}, error => {}
        );

        // then
        expect( mockHttp.get ).toHaveBeenCalledWith( expectedUrl );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method getBinaryFileData: SHOULD call other functions with right parameters WHEN get binary Response ', () => {
        // given
        let fileName: string = 'test';
        let fileExtension: string = 'xls';
        let expectedResponse: Response = new Response( new ResponseOptions );
        let expectedResponseType: number = 3;
        let headerList: Headers = new Headers();
        headerList.append( 'Content-Type', 'application/json' );

        spyOn( mockFileService, 'downloadBinaryFile' ).and.stub();
        spyOn( mockHttp, 'get' ).and.returnValue( Observable.of( expectedResponse ) );
        spyOn( underTest, 'handleError' ).and.returnValue( {} );

        // when
        underTest.getBinaryFileData( urlPath, fileName, fileExtension ).subscribe();

        // then
        expect( mockFileService.downloadBinaryFile ).toHaveBeenCalledWith( expectedResponse, fileName, fileExtension );
        expect( mockHttp.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
        expect( expectedRequestOptions.responseType ).toEqual( expectedResponseType );
    } );

    it( 'Method getBinaryFileData: SHOULD handle error WHEN error occurs', () => {
        // given
        spyOn( mockHttp, 'get' ).and.returnValue(Observable.throw(new Error));
        spyOn( mockFileService, 'downloadBinaryFile' );
        spyOn( underTest, 'handleError' ).and.returnValue( {} );

        // when
        underTest.getBinaryFileData( urlPath, 'filename', 'xls' ).subscribe(
            actual => {
            },
            error => {
            }
        );

        // then
        expect( mockFileService.downloadBinaryFile ).not.toHaveBeenCalled();
        expect( mockHttp.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    } );

    it( 'Method postDataAndExtractData: SHOULD parse received response data to json WHEN no error occurs', () => {
        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        let expectedJson = { data: 'json data json json json' };
        responseMock[ 'json' ] = () => expectedJson;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        spyOn( mockHttp, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractData( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actual ).toEqual( expectedJson );
        } );
    } );

    it( 'Method postDataAndExtractData: SHOULD handle error WHEN error occurs', () => {
        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        spyOn( mockHttp, 'post' ).and.returnValue(Observable.throw(new Error));
        spyOn( underTest, 'handleError' ).and.returnValue( {} );

        // when
        underTest.postDataAndExtractData( urlPath, dataInput ).subscribe(
            actual => {
            },
            error => {
            }
        );

        // then
        expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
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
        spyOn( mockHttp, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractDataWithStatus( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( actual ).toEqual( expected );
        } );

        expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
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
        spyOn( mockHttp, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractDataWithStatus( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( actual ).toEqual( expectedResponse );
        } );
        expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
    } );

    it( 'Method postDataAndExtractDataWithStatus: SHOULD handle error WHEN error occurred', () => {
        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( mockHttp, 'post' ).and.returnValue( Observable.throw( new Error ) );
        spyOn( underTest, 'handleError' ).and.returnValue( {} );

        // when
        underTest.postDataAndExtractDataWithStatus( urlPath, dataInput ).subscribe(
            actual => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method postDataAndExtractResult: SHOULD post data and return false WHEN received response status is not 200 OK', () => {
        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 222;
        let expected = false;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( mockHttp, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( actual ).toEqual( expected );
        } );
        expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
    } );

    it( 'Method postDataAndExtractResult: SHOULD post data and return true WHEN received response status is 200 OK', () => {

        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 200;
        let expected = true;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        spyOn( mockHttp, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actual ).toEqual( expected );
        } );
    } );

    it( 'Method postDataAndExtractResult: SHOULD handle error WHEN error occurred', () => {
        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( mockHttp, 'post' ).and.returnValue( Observable.throw( new Error ) );
        spyOn( underTest, 'handleError' ).and.callThrough();

        // when
        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe(
            actual => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method postDataAndGetResponseStatus: SHOULD return response status code WHEN called', () => {
        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 333;
        let expected = 333;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( mockHttp, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndGetResponseStatus( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actual ).toEqual( expected );
        } );
    } );

    it( 'Method postDataAndGetResponseStatus: SHOULD handle error WHEN error occurs', () => {
        // given
        spyOn( mockHttp, 'post' ).and.returnValue( Observable.throw( new Error ) );
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        let jsonStringifiedData: any = '"data"';

        // when
        underTest.postDataAndGetResponseStatus( urlPath, 'data' ).subscribe(
            actual => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method postDataAndGetResponseStatusWithoutCatchError SHOULD return response status code WHEN called', () => {
        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 333;
        let expected = 333;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( mockHttp, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndGetResponseStatusWithoutCatchError( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actual ).toEqual( expected );
        } );
    } );

    it( 'Method postDataAndGetResponseStatusWithoutCatchError SHOULD not call handle error WHEN error occurs', () => {
        // given
        spyOn( mockHttp, 'post' ).and.returnValue( Observable.throw( new Error ) );
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        let jsonStringifiedData: any = '"data"';

        // when
        underTest.postDataAndGetResponseStatusWithoutCatchError( urlPath, 'data' ).subscribe(
            actual => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).not.toHaveBeenCalled();
    } );

    it( 'Method putDataAndExtractData: SHOULD parse received response data to json after Putting data WHEN no error occurs', () => {
        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        let expectedJson = { data: 'json data json json json' };
        responseMock[ 'json' ] = () => expectedJson;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( mockHttp, 'put' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.putDataAndExtractData( urlPath, dataInput ).subscribe(
            actual => {

                // then
                expect( mockHttp.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
                expect( actual ).toEqual( expectedJson )
            }
        )
    } );

    it( 'Method putDataAndExtractData: SHOULD handle error WHEN error occurs', () => {
        // given
        spyOn( mockHttp, 'put' ).and.returnValue( Observable.throw( new Error ) );
        spyOn( underTest, 'handleError' ).and.returnValue( {} );
        let jsonStringifiedData: any = '"data"';

        // when
        underTest.putDataAndExtractData( urlPath, 'data' ).subscribe(
            actual => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( mockHttp.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method putDataAndExtractResult: SHOULD send data using PUT method then return true WHEN response status is 200 OK', () => {
        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';
        let expected: boolean = true;

        spyOn( mockHttp, 'put' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( actual ).toEqual( expected );
        } );
        expect( mockHttp.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
    } );


    it( 'Method putDataAndExtractResult: SHOULD send data using PUT method then return false WHEN response status is not 200 OK', () => {
        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 201;
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';
        let expected: boolean = false;

        spyOn( mockHttp, 'put' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe( actual => {

            // then
            expect( actual ).toEqual( expected );
        } );
        expect( mockHttp.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
    } );

    it( 'Method putDataAndExtractResult: SHOULD handle error WHEN error occurs', () => {
        // given
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( mockHttp, 'put' ).and.returnValue( Observable.throw( new Error ) );
        spyOn( underTest, 'handleError' ).and.returnValue( {} );

        // when
        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe(
            actual => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( mockHttp.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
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
        spyOn( mockHttp, 'put' ).and.returnValue( Observable.of( responseMock ) );
        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );

        // when
        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe( actual => {

            // then
            expect( actual ).toBe( expected );
        } );
        expect( mockHttp.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );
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

        spyOn( mockHttp, 'put' ).and.returnValue( Observable.of( responseMock ) );
        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );

        // when
        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe( actual => {

            // then
            expect( actual ).toBe( expected );
        } );
        expect( mockHttp.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );
    } );

    it( 'Method putFormDataAndExtractResult: SHOULD handle error WHEN error occurs', () => {
        // given
        let formDataMock = new FormData();
        let headerMock = new Headers();
        let packetHeader = {};
        packetHeader[ 'headers' ] = headerMock;
        let expectedRequestOptionsParameter = new RequestOptions( packetHeader );

        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );
        spyOn( mockHttp, 'put' ).and.returnValue( Observable.throw( new Error ) );
        spyOn( underTest, 'handleError' ).and.returnValue( {} );

        // when
        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe(
            actual => {
            },
            ( error: Error ) => {
            }
        );

        // then
        expect( mockHttp.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method deleteData: SHOULD send DELETE request and return true WHEN received response status is 200 OK', () => {
        // given
        let responseMock = {
            data: 'data',
            status: 200
        };
        let expected = true;

        spyOn( mockHttp, 'delete' ).and.returnValue( Observable.of( responseMock ) );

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
        spyOn( mockHttp, 'delete' ).and.returnValue( Observable.of( responseMock ) );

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

        spyOn( mockHttp, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractResultWithoutJwt( urlPath, dataInput ).subscribe( ( actual ) => {

            // then
            expect( actual ).toBe( expected );
        } );
        expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedHeaderRequestOption );
    } );

    it( 'Method postDataAndExtractResultWithoutJwt: SHOULD post data without JWT token and return false WHEN response status is not 200 OK', () => {
        // given
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock.status = 201;
        let expected = false;
        let headerList: Headers = new Headers();
        headerList.append( 'Content-Type', 'application/json' );
        let expectedHeaderRequestOption = new RequestOptions( { headers: headerList } );

        spyOn( mockHttp, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractResultWithoutJwt( urlPath, dataInput ).subscribe( ( actual ) => {

            // then
            expect( actual ).toBe( expected );
        } );
        expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedHeaderRequestOption );
    } );

    it( 'Method postDataAndExtractJsonWithoutJwt: SHOULD post data without JWT token and return correct response WHEN no error occurs', () => {
        // given
        const dataInput: any = 'data';
        const jsonStringifiedData: any = '"data"';
        const responseMock: Response = new Response( new ResponseOptions );
        const expected = { data: 'json data json json json' };
        responseMock['json'] = () => expected;
        const headerList: Headers = new Headers();
        headerList.append( 'Content-Type', 'application/json' );
        const expectedHeaderRequestOption = new RequestOptions( { headers: headerList } );

        spyOn( mockHttp, 'post' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.postDataAndExtractJsonWithoutJwt( urlPath, dataInput ).subscribe( ( actual ) => {

            // then
            expect( mockHttp.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedHeaderRequestOption );
            expect( actual ).toBe( expected );
        } );
    } );

    it( 'Method handleError: SHOULD navigate to sign-in page WHEN received response status is 400 Bad Request', () => {
        // given
        let responseOptions: ResponseOptions = new ResponseOptions( {
            status: 400
        } );
        let mockResponse: Response = new Response( responseOptions );
        let expectedParameter = [ '/sign-in' ];
        let expectedError = Observable.throw( new Error( 'Response with status: 400 null for URL: null' ) );
        spyOn(mockErrorLogService, 'handleErrorLog').and.stub();

        // when
        let actual = underTest.handleError( mockResponse );

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( expectedParameter );
        expect( actual ).toEqual( expectedError );
    } );

    it( 'Method handleError: SHOULD return error without navigating to the sign-in page WHEN received response status is not 400 Bad Request', () => {
        // given
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 401;
        let expected = Observable.throw( new Error( 'Response with status: 401 null for URL: null' ) );
        spyOn( mockErrorLogService, 'handleErrorLog' ).and.stub();

        // when
        let actual: ErrorObservable = underTest.handleError( responseMock );

        // then
        expect( actual ).toEqual( expected );
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    } );

    it( 'Method handleError: SHOULD return error without navigating to the sign-in page WHEN an error occurs', () => {
        // given
        let errorMock: Error = new Error( 'Custom error' );
        let expected = Observable.throw( errorMock );
        spyOn( mockErrorLogService, 'handleErrorLog' ).and.stub();

        // when
        let actual: ErrorObservable = underTest.handleError( errorMock );

        // then
        expect( actual ).toEqual( expected );
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    } );
} );
