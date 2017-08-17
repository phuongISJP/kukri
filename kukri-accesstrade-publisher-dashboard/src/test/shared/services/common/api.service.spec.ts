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
import { env } from '../../../../environments/environment';
import { apiRequestHeader } from '../../../../app/shared/constants/api';
import contentType = apiRequestHeader.contentType;

let pathTest = 'url';
let expectedPathTest = env.apiUrl + pathTest;

describe( 'Test ApiService: ', () => {
    let apiService: ApiService;
    let expectedRequestOptions: RequestOptions;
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
        expectedRequestOptions = new RequestOptions();
        expectedRequestOptions[ 'url' ] = 'url dump';
        expectedRequestOptions[ 'body' ] = 'body dump';
        spyOn( JwtService.prototype, 'generateRequestOptions' ).and.returnValue( Observable.of( expectedRequestOptions ) );
        apiService = new ApiService( http, router, stringService, jwtService, fileService );

    } ) );

    it( 'Method getData: Result should be defined ', () => {
        let responseMock: Response = new Response( new ResponseOptions );
        let expectedResult = { data: 'json data json data' };
        responseMock[ 'json' ] = () => expectedResult;
        spyOn( Http.prototype, 'get' ).and.returnValue( Observable.of( responseMock ) );
        apiService.getData( pathTest ).subscribe( actualResult => {
            expect( Http.prototype.get ).toHaveBeenCalledWith( expectedPathTest, expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );

    } );

    it( 'Method getData: When error occurred it should catch error', () => {
        let expectedErrorMessage: string = 'Error con me no roi';
        spyOn( Http.prototype, 'get' ).and.throwError( expectedErrorMessage );
        apiService.getData( pathTest ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( Http.prototype.get ).toHaveBeenCalledWith( expectedPathTest, expectedRequestOptions );
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
    } );

    it( 'Method getBinaryFileData: Result should be defined ', () => {
        let fileName: string = 'test';
        let fileExtension: string = 'xls';
        let resultDownload = {
            fileName: fileName,
            fileEx: fileExtension
        };
        let expectedResult = { result: 'Get data' };

        spyOn( FileService.prototype, 'downloadBinaryFile' ).and.returnValue( resultDownload );
        spyOn( Http.prototype, 'get' ).and.returnValue( Observable.of( {} ) );
        spyOn( ApiService.prototype, 'extractData' ).and.returnValue( expectedResult );

        apiService.getBinaryFileData( pathTest, fileName, fileExtension ).subscribe( actualResult => {
            expect( Http.prototype.get ).toHaveBeenCalledWith( expectedPathTest, expectedRequestOptions );
            expect( actualResult ).toEqual( resultDownload );
        } );
    } );

    it( 'Method getBinaryFileData: When error occurred it should catch error', () => {
        let expectedErrorMessage: string = 'Error conmenoroi';

        spyOn( Http.prototype, 'get' ).and.throwError( expectedErrorMessage );

        apiService.getBinaryFileData( pathTest, 'filename', 'xls' ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( Http.prototype.get ).toHaveBeenCalledWith( expectedPathTest, expectedRequestOptions );
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
    } );

    it( 'Method postDataAndExtractData: After Posting data, it should parse received response data to json', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        let expectedResult = { data: 'json data ksadfkajsdfk jhsdkjf json json json' };
        responseMock[ 'json' ] = () => expectedResult;
        let data: any = 'data';

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        apiService.postDataAndExtractData( pathTest, data ).subscribe( result => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedRequestOptions );
            expect( result ).toEqual( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractData: Parse failed it will throw error message ', () => {
        let expectedErrorMessage = 'Have error';
        let data: any = 'data';

        spyOn( Http.prototype, 'post' ).and.throwError( expectedErrorMessage );

        apiService.postDataAndExtractData( pathTest, data ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( Http.prototype.post ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedRequestOptions );
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
    } );

    it( 'Method postDataAndGetResponseStatus: Should return Response status code', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 33300;
        let expectedResult = 33300;
        let data: any = 'data';

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        apiService.postDataAndGetResponseStatus( pathTest, data ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method putDataAndExtractData: After Putting data, it should parse received response data to json', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        let expectedResult = { data: 'json data ksadfkajsdfk jhsdkjf json json json' };
        responseMock[ 'json' ] = () => expectedResult;
        let data: any = 'data';

        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );

        apiService.putDataAndExtractData( pathTest, data ).subscribe(
            result => {
                expect( Http.prototype.put ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedRequestOptions );
                expect( result ).toEqual( expectedResult )
            }
        )

    } );

    it( 'Method putDataAndExtractData: Parse failed it will throw error message ', () => {
        let expectedErrorMessage = 'Have error';
        spyOn( Http.prototype, 'put' ).and.throwError( expectedErrorMessage );
        apiService.putDataAndExtractData( pathTest, 'data' ).subscribe(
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
        let data = 'data';
        let expectedResult: boolean = true;

        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );

        apiService.putDataAndExtractResult( pathTest, data ).subscribe( actualResult => {
            expect( Http.prototype.put ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );


    it( 'Method putDataAndExtractResult: Send send data using PUT method then return false if Response status is not 200', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 201;
        let data = 'data';
        let expectedResult: boolean = false;

        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );

        apiService.putDataAndExtractResult( pathTest, data ).subscribe( actualResult => {
            expect( Http.prototype.put ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method putDataAndExtractResult: Fail will throw error', () => {
        let data = 'data';
        let expectedErrorMessage = 'have error';

        spyOn( Http.prototype, 'put' ).and.throwError( expectedErrorMessage );

        apiService.putDataAndExtractResult( pathTest, data ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( Http.prototype.put ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedRequestOptions );
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        )
    } );

    it( 'Method postDataAndExtractDataWithStatus: Should return Response Json data and status with status OK', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        let expectedJsonData = { data: 'json data ksadfkajsdfk jhsdkjf json json json' };
        responseMock[ 'json' ] = () => expectedJsonData;
        let expectedResult = {
            data: expectedJsonData,
            isStatusOk: true
        };
        let data: any = 'data';

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        apiService.postDataAndExtractDataWithStatus( pathTest, data ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );

    } );

    it( 'Method postDataAndExtractDataWithStatus: Should return Response Json data and status with status is not OK', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 222;
        let expectedJsonData = { data: 'json data ksadfkajsdfk jhsdkjf json json json' };
        responseMock[ 'json' ] = () => expectedJsonData;
        let expectedResult = {
            data: expectedJsonData,
            isStatusOk: false
        };
        let data: any = 'data';

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        apiService.postDataAndExtractDataWithStatus( pathTest, data ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractDataWithStatus: When failed it will throw error message', () => {
        let data: any = 'data';
        let expectedErrorMessage = 'Have error';

        spyOn( Http.prototype, 'post' ).and.throwError( expectedErrorMessage );

        apiService.postDataAndExtractDataWithStatus( pathTest, data ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( Http.prototype.post ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedRequestOptions );
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
    } );

    it( 'Method postDataAndExtractResult: Should post data and return false if received Response status is not 200', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 222;
        let expectedResult = false;
        let data: any = 'data';

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        apiService.postDataAndExtractResult( pathTest, data ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractResult: Should post data and return true if received Response status is  200', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 200;
        let expectedResult = true;
        let data: any = 'data';

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        apiService.postDataAndExtractResult( pathTest, data ).subscribe( actualResult => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedRequestOptions );
            expect( actualResult ).toEqual( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractResult: When failed it will throw error message', () => {
        let data: any = 'data';
        let expectedErrorMessage = 'Have error';

        spyOn( Http.prototype, 'post' ).and.throwError( expectedErrorMessage );

        apiService.postDataAndExtractResult( pathTest, data ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( Http.prototype.post ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedRequestOptions );
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
    } );

    it( 'Method generateRequestOptions: Should return RequestOptions contains Content-type with given input value', () => {
        let contentTypeName = 'Content-Type';
        let contentTypeData = 'dump';
        let result = apiService.generateRequestOptions( contentTypeData ).headers.get( contentTypeName );

        expect( result ).toEqual( contentTypeData );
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

        apiService.putFormDataAndExtractResult( pathTest, formDataMock ).subscribe( result => {
            expect( Http.prototype.put ).toHaveBeenCalledWith( expectedPathTest, formDataMock, expectedRequestOptionsParameter );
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

        apiService.putFormDataAndExtractResult( pathTest, formDataMock ).subscribe( result => {
            expect( Http.prototype.put ).toHaveBeenCalledWith( expectedPathTest, formDataMock, expectedRequestOptionsParameter );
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
        apiService.putFormDataAndExtractResult( pathTest, formDataMock ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( Http.prototype.put ).toHaveBeenCalledWith( expectedPathTest, formDataMock, expectedRequestOptionsParameter );
                expect( error.message ).toEqual( expectedErrorMessage );
            }
        );
    } );

    it( 'Method postDataAndExtractResultWithoutJwt: post data without Authentication and return true if Response status is 200', () => {
        let data: any = 'data';
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock.status = 200;
        let expectedResult = true;
        let headerList: Headers = new Headers();
        headerList.append( 'Content-Type', contentType );
        let expectedHeaderRequestOption = new RequestOptions( { headers: headerList } );

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );
        apiService.postDataAndExtractResultWithoutJwt( pathTest, data ).subscribe( ( actualResult ) => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedHeaderRequestOption );
            expect( actualResult ).toBe( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractResultWithoutJwt: post data without Authentication and return false if Response status is not 200', () => {
        let data: any = 'data';
        let responseMock: Response = new Response( new ResponseOptions );
        responseMock.status = 201;
        let expectedResult = false;
        let headerList: Headers = new Headers;
        headerList.append( 'Content-Type', contentType );
        let expectedHeaderRequestOption = new RequestOptions( { headers: headerList } );

        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );

        apiService.postDataAndExtractResultWithoutJwt( pathTest, data ).subscribe( ( actualResult ) => {
            expect( Http.prototype.post ).toHaveBeenCalledWith( expectedPathTest, JSON.stringify( data ), expectedHeaderRequestOption );
            expect( actualResult ).toBe( expectedResult );
        } );
    } );

    it( 'Method deleteData: Should return true if received response data status is 200', () => {
        let responseMock = {
            data: 'data',
            status: 200
        };
        let expectedResult = true;

        spyOn( Http.prototype, 'delete' ).and.returnValue( Observable.of( responseMock ) );

        apiService.deleteData( pathTest ).subscribe( actualResult => {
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

        apiService.deleteData( pathTest ).subscribe( actualResult => {
            expect( actualResult ).toBe( expectedResult );
        } );
    } );

    it( 'Method handleError: should use function router.navigate if received Response status is 400', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 400;
        spyOn( Router.prototype, 'navigate' ).and.returnValue( true );

        apiService.handleError( responseMock );
        expect( Router.prototype.navigate ).toHaveBeenCalled();

    } );

    it( 'Method handleError: should return error if received Response status is not 400', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 401;
        let actualResult = apiService.handleError( responseMock );

        expect( actualResult ).toEqual( Observable.throw( null ) );

    } );
} );



