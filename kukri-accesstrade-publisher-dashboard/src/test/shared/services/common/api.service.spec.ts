import {
    Http,
    RequestOptions,
    ConnectionBackend,
    Response,
    ResponseOptions,
    Headers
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
import { apiRequestHeader } from '../../../../app/shared/constants/api';
import contentType = apiRequestHeader.contentType;


describe( 'Test ApiService: ', () => {
    const expectedRequestOptions: RequestOptions = new RequestOptions();
    const urlPath = 'urlPath';
    const baseApiUrl = 'baseApiUrl/';
    const expectedUrl = 'baseApiUrl/urlPath';

    let underTest: ApiService;

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                Http,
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

    beforeEach( inject( [ Http, Router, StringService, JwtService, FileService ], ( http: Http, router: Router, stringService: StringService, jwtService: JwtService, fileService: FileService ) => {
        expectedRequestOptions[ 'url' ] = 'url dump';
        expectedRequestOptions[ 'body' ] = 'body dump';

        spyOn( JwtService.prototype, 'generateRequestOptions' ).and.returnValue( Observable.of( expectedRequestOptions ) );
        underTest = new ApiService( http, router, stringService, jwtService, fileService );
        spyOn( underTest, 'getBaseUrl' ).and.returnValue( baseApiUrl );
    } ) );

    it( 'Method getData: Result should be defined ', () => {
        let responseMock: Response = new Response( new ResponseOptions );
        let expectedResult = { data: 'json data json data' };
        responseMock[ 'json' ] = () => expectedResult;

        spyOn( Http.prototype, 'get' ).and.returnValue( Observable.of( responseMock ) );

        underTest.getData( urlPath ).subscribe( actualResult => {

            expect( Http.prototype.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );

    } );

    it( 'Method getData: When error occurred it should catch error', () => {
        let expectedErrorMessage: string = 'Have error';
        spyOn( Http.prototype, 'get' ).and.throwError( expectedErrorMessage );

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
        let fileName: string = 'test';
        let fileExtension: string = 'xls';
        let expectedGetResult: Response = new Response( new ResponseOptions );
        let expectedResponseType: number = 3;
        spyOn( FileService.prototype, 'downloadBinaryFile' ).and.callFake( () => {
        } );
        spyOn( Http.prototype, 'get' ).and.returnValue( Observable.of( expectedGetResult ) );

        underTest.getBinaryFileData( urlPath, fileName, fileExtension ).subscribe( () => {

            expect( FileService.prototype.downloadBinaryFile ).toHaveBeenCalled();
            expect( FileService.prototype.downloadBinaryFile ).toHaveBeenCalledWith( expectedGetResult, fileName, fileExtension );
            expect( Http.prototype.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
            expect( expectedRequestOptions.responseType ).toEqual( expectedResponseType );
        } );
    } );

    it( 'Method getBinaryFileData: When error occurred it should catch error', () => {
        let expectedErrorMessage: string = 'Have error ';

        spyOn( Http.prototype, 'get' ).and.throwError( expectedErrorMessage );
        spyOn( FileService.prototype, 'downloadBinaryFile');
        underTest.getBinaryFileData( urlPath, 'filename', 'xls' ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect(FileService.prototype.downloadBinaryFile).not.toHaveBeenCalled();
                expect( Http.prototype.get ).toHaveBeenCalledWith( expectedUrl, expectedRequestOptions );
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
    } );

    it( 'Method postDataAndExtractData: After Posting data, it should parse received response data to json', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        let expectedResult = { data: 'json data json json json' };
        responseMock[ 'json' ] = () => expectedResult;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        underTest.postDataAndExtractData( urlPath, dataInput ).subscribe( result => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( result ).toEqual( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractData: Parse failed it will throw error message ', () => {
        let expectedErrorMessage = 'Have error';
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        spyOn( Http.prototype, 'post' ).and.throwError( expectedErrorMessage );

        underTest.postDataAndExtractData( urlPath, dataInput ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
    } );

    it( 'Method postDataAndExtractDataWithStatus: Should return Response Json data and status with status OK', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        let expectedJsonData = { data: 'json data json json json' };
        responseMock[ 'json' ] = () => expectedJsonData;
        let expectedResult = {
            data: expectedJsonData,
            isStatusOk: true
        };
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        underTest.postDataAndExtractDataWithStatus( urlPath, dataInput ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );

    } );

    it( 'Method postDataAndExtractDataWithStatus: Should return Response Json data and status with status is not OK', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 222;
        let expectedJsonData = { data: 'json data json json json' };
        responseMock[ 'json' ] = () => expectedJsonData;
        let expectedResult = {
            data: expectedJsonData,
            isStatusOk: false
        };
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        underTest.postDataAndExtractDataWithStatus( urlPath, dataInput ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractDataWithStatus: When failed it will throw error message', () => {
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let expectedErrorMessage = 'Have error';

        spyOn( Http.prototype, 'post' ).and.throwError( expectedErrorMessage );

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
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 222;
        let expectedResult = false;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractResult: Should post data and return true if received Response status is  200', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 200;
        let expectedResult = true;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractResult: When failed it will throw error message', () => {
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let expectedErrorMessage = 'Have error';

        spyOn( Http.prototype, 'post' ).and.throwError( expectedErrorMessage );

        underTest.postDataAndExtractResult( urlPath, dataInput ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
    } );

    it( 'Method postDataAndGetResponseStatus: Should return Response status code', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 33300;
        let expectedResult = 33300;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        underTest.postDataAndGetResponseStatus( urlPath, dataInput ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method putDataAndExtractData: After Putting data, it should parse received response data to json', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        let expectedResult = { data: 'json data json json json' };
        responseMock[ 'json' ] = () => expectedResult;
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';

        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );

        underTest.putDataAndExtractData( urlPath, dataInput ).subscribe(
            result => {
                expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
                expect( result ).toEqual( expectedResult )
            }
        )

    } );

    it( 'Method putDataAndExtractData: Parse failed it will throw error message ', () => {
        let expectedErrorMessage = 'Have error';
        spyOn( Http.prototype, 'put' ).and.throwError( expectedErrorMessage );
        underTest.putDataAndExtractData( urlPath, 'data' ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( error ).toBeDefined();
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
    } );

    it( 'Method putDataAndExtractResult: Send send data using PUT method then return true if Response status is 200', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';
        let expectedResult: boolean = true;

        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );

        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe( actualResult => {

            expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );


    it( 'Method putDataAndExtractResult: Send send data using PUT method then return false if Response status is not 200', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 201;
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';
        let expectedResult: boolean = false;

        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );

        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe( actualResult => {
            expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method putDataAndExtractResult: Fail will throw error', () => {
        let dataInput = 'data';
        let jsonStringifiedData: any = '"data"';
        let expectedErrorMessage = 'have error';

        spyOn( Http.prototype, 'put' ).and.throwError( expectedErrorMessage );

        underTest.putDataAndExtractResult( urlPath, dataInput ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedRequestOptions );
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        )
    } );

    it( 'Method putFormDataAndExtractResult: Should return true if received response data status is 200 ', () => {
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

        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );
        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );

        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe( result => {
            expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );
            expect( result ).toBe( expectedResult );
        } );

    } );

    it( 'Method putFormDataAndExtractResult: Should return false if received response data status is not 200', () => {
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
        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );
        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );

        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe( result => {
            expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );
            expect( result ).toBe( expectedResult );
        } );

    } );

    it( 'Method putFormDataAndExtractResult: When failed it will throw error message', () => {
        let formDataMock = new FormData();
        let headerMock = new Headers();
        let expectedErrorMessage = 'Have error';
        let packetHeader = {};
        packetHeader[ 'headers' ] = headerMock;
        let expectedRequestOptionsParameter = new RequestOptions( packetHeader );

        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( headerMock ) );
        spyOn( Http.prototype, 'put' ).and.throwError( expectedErrorMessage );
        underTest.putFormDataAndExtractResult( urlPath, formDataMock ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( Http.prototype.put ).toHaveBeenCalledWith( expectedUrl, formDataMock, expectedRequestOptionsParameter );
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
    } );

    it( 'Method deleteData: Should return true if received response data status is 200', () => {
        let responseMock = {
            data: 'data',
            status: 200
        };
        let expectedResult = true;

        spyOn( Http.prototype, 'delete' ).and.returnValue( Observable.of( responseMock ) );

        underTest.deleteData( urlPath ).subscribe( actualResult => {
            expect( actualResult ).toBe( expectedResult );
        } );
    } );

    it( 'Method deleteData: Should return true if received response data status is 200 otherwise false', () => {
        let responseMock = {
            data: 'data',
            status: 220
        };
        let expectedResult = false;

        spyOn( Http.prototype, 'delete' ).and.returnValue( Observable.of( responseMock ) );

        underTest.deleteData( urlPath ).subscribe( actualResult => {
            expect( actualResult ).toBe( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractResultWithoutJwt: post data without Authentication and return true if Response status is 200', () => {
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock.status = 200;
        let expectedResult = true;
        let headerList: Headers = new Headers();
        headerList.append( 'Content-Type', contentType );
        let expectedHeaderRequestOption = new RequestOptions( { headers: headerList } );

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );
        underTest.postDataAndExtractResultWithoutJwt( urlPath, dataInput ).subscribe( ( actualResult ) => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedHeaderRequestOption );
            expect( actualResult ).toBe( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractResultWithoutJwt: post data without Authentication and return false if Response status is not 200', () => {
        let dataInput: any = 'data';
        let jsonStringifiedData: any = '"data"';
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock.status = 201;
        let expectedResult = false;
        let headerList: Headers = new Headers;
        headerList.append( 'Content-Type', contentType );
        let expectedHeaderRequestOption = new RequestOptions( { headers: headerList } );

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        underTest.postDataAndExtractResultWithoutJwt( urlPath, dataInput ).subscribe( ( actualResult ) => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedUrl, jsonStringifiedData, expectedHeaderRequestOption );
            expect( actualResult ).toBe( expectedResult );
        } );
    } );

    it( 'Method handleError: should use function router.navigate if received Response status is 400', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 400;

        spyOn( Router.prototype, 'navigate' ).and.callFake( () => {
        } );

        underTest.handleError( responseMock );
        expect( Router.prototype.navigate ).toHaveBeenCalled();


    } );

    it( 'Method handleError: should return error if received Response status is not 400', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 401;
        let expectedResult = Observable.throw( null );
        let actualResult = underTest.handleError( responseMock );
        spyOn( Router.prototype, 'navigate' );
        expect( actualResult ).toEqual( expectedResult );
        expect( Router.prototype.navigate ).not.toHaveBeenCalled();

    } );

    it( 'Method generateRequestOptions: Should return RequestOptions contains Content-type with given input value', () => {
        let contentTypeName = 'Content-Type';
        let contentTypeData = 'dump';
        let result = underTest.generateRequestOptions( contentTypeData ).headers.get( contentTypeName );

        expect( result ).toEqual( contentTypeData );
    } );

} );



