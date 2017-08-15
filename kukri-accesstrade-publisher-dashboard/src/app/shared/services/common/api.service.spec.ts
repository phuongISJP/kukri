import {
    Http,
    RequestOptions,
    ConnectionBackend,
    BaseRequestOptions, Response, ResponseOptions, Headers
} from '@angular/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map';
import 'rxjs/Rx' ;
import { StringService, JwtService, FileService, ApiService, MomentService } from './';
import { inject, TestBed } from '@angular/core/testing';

describe( 'Test ApiService: ', () => {
    let apiService: ApiService;
    let baseOption = BaseRequestOptions;

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                Http,
                { provide: Router },
                StringService,
                JwtService,
                FileService,
                ConnectionBackend,
                { provide: RequestOptions, useValue: baseOption },
                MomentService,
                { provide: Observable }
            ]
        } );
    } );

    beforeEach( inject( [ Http, Router, StringService, JwtService, FileService ], ( http: Http, router: Router, stringService: StringService, jwtService: JwtService, fileService: FileService ) => {

        spyOn( JwtService.prototype, 'generateRequestOptions' ).and.returnValue( Observable.of(  ) );
        apiService = new ApiService( http, router, stringService, jwtService, fileService );

    } ) );

    it( 'Method getData: Result should be defined ', () => {
        //mock get function of Http service
        spyOn( Http.prototype, 'get' ).and.returnValue( Observable.of( {} ) );
        let expectedResultMock = { result: 'Get data' };
        spyOn( ApiService.prototype, 'extractData' ).and.returnValue( expectedResultMock );
        apiService.getData( 'url' ).subscribe( result => {
            expect( result ).toBeDefined();
            expect( result ).toEqual( expectedResultMock );
        } );
    } );

    it( 'Method getData: When error occurred it should catch error', () => {
        let errorMessage: string = 'Error con me no roi';
        spyOn( Http.prototype, 'get' ).and.throwError( errorMessage );
        apiService.getData( 'url' ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( error ).toBeDefined();
                expect( error.message ).toEqual( errorMessage );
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
        spyOn( FileService.prototype, 'downloadBinaryFile' ).and.returnValue( resultDownload );
        spyOn( Http.prototype, 'get' ).and.returnValue( Observable.of( {} ) );
        let mockResult = { result: 'Get data' };
        spyOn( ApiService.prototype, 'extractData' ).and.returnValue( mockResult );
        apiService.getBinaryFileData( 'url', fileName, fileExtension ).subscribe( result => {
            expect( result ).toBeDefined();
            expect( result ).toEqual( resultDownload );
        } );
    } );

    it( 'Method getBinaryFileData: When error occurred it should catch error', () => {
        let errorMessage: string = 'Error conmenoroi';
        spyOn( Http.prototype, 'get' ).and.throwError( errorMessage );
        apiService.getBinaryFileData( 'url', 'filename', 'xls' ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( error ).toBeDefined();
                expect( error.message ).toEqual( errorMessage );
            }
        );
    } );

    it( 'Method postDataAndExtractData: After Posting data, it should parse received response data to json', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        let expectedResult = responseMock.json();
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );
        apiService.postDataAndExtractData( 'url', 'data' ).subscribe( result => {
            expect( result ).toEqual( expectedResult );
        } );
    } );

    it( 'Method postDataAndExtractData: Parse failed it will throw error message ', () => {
        let errorMessage = 'Have error';
        spyOn( Http.prototype, 'post' ).and.throwError( errorMessage );
        apiService.postDataAndExtractData( 'url', 'data' ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( error ).toBeDefined();
                expect( error.message ).toEqual( errorMessage );
            }
        );
    } );

    it( 'Method postDataAndGetResponseStatus: Should return Response status code', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 200;
        spyOn( Http.prototype, 'post' ).and.returnValue( Observable.of( responseMock ) );
        apiService.postDataAndGetResponseStatus( 'url', 'data' ).subscribe( result => {
            expect( result ).toEqual( responseMock.status );
        } );
    } );

    it( 'Method putDataAndExtractData: After Putting data, it should parse received response data to json', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        let expectedResult = responseMock.json();
        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );
        apiService.putDataAndExtractData( 'url', 'data' ).subscribe(
            result => {
                expect(result).toEqual(expectedResult)
            }
        )

    } );

    it( 'Method putDataAndExtractData: Parse failed it will throw error message ', () => {
        let errorMessage = 'Have error';
        spyOn( Http.prototype, 'put' ).and.throwError( errorMessage );
        apiService.putDataAndExtractData( 'url', 'data' ).subscribe(
            result => {
            },
            ( error: Error ) => {
                expect( error ).toBeDefined();
                expect( error.message ).toEqual( errorMessage );
            }
        );
    } );

    it( 'Method extractResult: should return Json type', () => {
        let responseMock: Response = Response.prototype;
        let jsonData = 'json data';
        responseMock[ 'json' ] = () => jsonData;
        let result = apiService.extractData( responseMock );
        expect( result ).toEqual( jsonData );
    } );

    it( 'Method extractResult: Should return true if Response status is 200 ', () => {
        let responseMock: Response = Response.prototype;
        responseMock[ 'status' ] = 200;
        expect( apiService.extractResult( responseMock ) ).toBe( true );
    } );


    it( 'Method extractData: Should return json data of Response type input', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        let json = responseMock.json();
        let resultExtractData = apiService.extractData( responseMock );
        expect( json ).toEqual( resultExtractData );
    } );

    it( 'Method extractDataWithStatus: Should return Response Json data and status with status OK', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 200;
        let expectResultMock = {
            data: responseMock.json(),
            isStatusOk: (responseMock.status === 200)
        };
        expect( apiService.extractDataWithStatus( responseMock ) ).toEqual( expectResultMock );
    } );

    it( 'Method extractDataWithStatus: Should return Response Json data and status with status is not OK', () => {
        let responseMock: Response = new Response( new ResponseOptions() );
        responseMock[ 'status' ] = 20;
        let expectResultMock = {
            data: responseMock.json(),
            isStatusOk: (responseMock.status === 200)
        };
        expect( apiService.extractDataWithStatus( responseMock ) ).toEqual( expectResultMock );
    } );

    it( 'Method generateRequestOptions: Should return RequestOptions contains Content-type with given input value', () => {
        let contentTypeName = 'Content-Type';
        let contentTypeData = 'dump';
        let result = apiService.generateRequestOptions( contentTypeData ).headers.get( contentTypeName );
        expect( result ).toEqual( contentTypeData );
    } );

    it( 'Method generateRequestOptionsByHeaders: given Headers and should return RequestOptions with that header', () => {
        let headerList: Headers = new Headers();
        let result = apiService.generateRequestOptionsByHeaders( headerList );
        expect( result instanceof RequestOptions ).toBe( true );
    } );

    it( 'Method putFormDataAndExtractResult: Should return true if received response data status is 200 otherwise false', () => {
        let responseMock = {
            data: 'data',
            status: 200
        };
        spyOn( Http.prototype, 'put' ).and.returnValue( Observable.of( responseMock ) );
        spyOn( JwtService.prototype, 'generateAuthorizationHeader' ).and.returnValue( Observable.of( {} ) );
        apiService.putFormDataAndExtractResult( 'url', new FormData ).subscribe( result => {
            expect( result ).toBe( responseMock.status === 200 );
        } );

    } );

    it( 'Method deleteData: Should return true if received response data status is 200 otherwise false', () => {
        let responseMock = {
            data: 'data',
            status: 200
        };
        spyOn( Http.prototype, 'delete' ).and.returnValue( Observable.of( responseMock ) );
        apiService.deleteData( 'url' ).subscribe( result => {
            expect( result ).toBe( responseMock.status === 200 );
        } );
    } );

} );



