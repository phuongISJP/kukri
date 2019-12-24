import { async, inject, TestBed, } from '@angular/core/testing';
import { ApiService, ErrorLogService, FileService, JwtService } from '../../../../app';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';

export class MockJwtService {
    generateRequestOptions(): Observable<any> {
        return null;
    };

    generateAuthorizationHeader(): Observable<any> {
        return null;
    };
}

export class MockErrorLogService {
    handleErrorLog( errorMessage: string ): void {
    }
}

export class MockRouter {
    navigate( commands: any[] ): Promise<boolean> {
        return null;
    }
}

export class MockHttp {
    get( path: string ): Observable<any> {
        return of( '' );
    }

    post( path: string ): Observable<any> {
        return of( '' );
    }

    put( path: string ): Observable<any> {
        return of( '' );
    }

    delete( path: string ): Observable<any> {
        return of( '' );
    }
}

describe( 'ApiService Test', () => {
    let underTest: ApiService;
    let mockJwtService: MockJwtService;
    let fileService: FileService;
    let errorLogService: MockErrorLogService;
    let http: HttpClient;
    let mockRouter = new MockRouter();
    const baseUrl = 'http://localhost:8338';

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [ApiService, FileService,
                { provide: ErrorLogService, useValue: new MockErrorLogService() },
                { provide: HttpClient, useValue: new MockHttp() },
                { provide: JwtService, useValue: new MockJwtService() },
                { provide: Router, useValue: mockRouter }]
        });
    });

    beforeEach( inject( [ApiService, FileService, HttpClient, JwtService, ErrorLogService, Router], (
        apiService: ApiService,
        fileServiceInjection: FileService,
        httpInjection: HttpClient,
        jwtServiceInjection: JwtService,
        errorLogServiceInjection: ErrorLogService,
        routerInjection: Router
    ) => {
        http = httpInjection;
        fileService = fileServiceInjection;
        underTest = apiService;
        errorLogService = errorLogServiceInjection;
        mockJwtService = jwtServiceInjection;
        mockRouter = routerInjection;

        spyOn( underTest, 'getBaseApiUrl' ).and.returnValue( baseUrl );
    }) );

    it( 'Method getData SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'json' });
        spyOn( underTest, 'handleError' );
        spyOn( http, 'get' ).and.returnValue( of( responseMock ) );

        // when
        const actual = underTest.getData( path );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value ).toBe( 'json' );
            expect( mockJwtService.generateRequestOptions ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        });
    });

    it( 'Method getData SHOULD call handle error WHEN error occurs', async(() => {
        // given
        const path = '/path';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'get' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.getData( path ).subscribe( value => { }, error => { });

        // then
        expect( http.get ).toHaveBeenCalledWith( 'http://localhost:8338/path', requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    }) );

    it( 'Method getBinaryFileData SHOULD call downloadBinaryFile WHEN no error occurs', () => {
        // given
        const path = '/path';
        const fileName = 'fileName';
        const fileType = 'fileType';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'test' });
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'get' ).and.returnValue( of( responseMock ) );
        spyOn( fileService, 'downloadBinaryFile' );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.getBinaryFileData( path, fileName, fileType );

        // then
        actual.subscribe( value => {
            expect( value ).toBeNull();
            expect( mockJwtService.generateRequestOptions ).toHaveBeenCalled();
            expect( http.get ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
            expect( fileService.downloadBinaryFile ).toHaveBeenCalledWith( 'test', fileName, fileType );
        });
    });

    it( 'Method getBinaryFileData SHOULD call downloadBinaryFile WHEN error occurs', async(() => {
        // given
        const path = '/path';
        const fileName = 'fileName';
        const fileType = 'fileType';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'get' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );
        spyOn( fileService, 'downloadBinaryFile' ).and.returnValue( 'test' );

        // when
        underTest.getBinaryFileData( path, fileName, fileType ).subscribe(
            actual => { }, error => { }
        );

        // then
        expect( http.get ).toHaveBeenCalledWith( 'http://localhost:8338/path', requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
        expect( fileService.downloadBinaryFile ).not.toHaveBeenCalled();
    }) );

    it( 'Method postDataAndExtractData SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( { body: { json: 'json' } });
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.postDataAndExtractData( path, data );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value.body.json ).toBe( 'json' );
            expect( mockJwtService.generateRequestOptions ).toHaveBeenCalled();
            expect( http.post ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        });
    });

    it( 'Method postDataAndExtractData SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.postDataAndExtractData( path, data ).subscribe(
            actual => { }, error => { }
        );

        // then
        expect( http.post ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    });

    it( 'Method postDataAndExtractDataWithStatus SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'json', status: 200 });
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.postDataAndExtractDataWithStatus( path, data );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value.data ).toBe( 'json' );
            expect( value.isStatusOk ).toBe( true );
            expect( mockJwtService.generateRequestOptions ).toHaveBeenCalled();
            expect( http.post ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        });
    });

    it( 'Method postDataAndExtractDataWithStatus SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue(of('error'));

        // when
        underTest.postDataAndExtractDataWithStatus( path, data ).subscribe(
            actual => { }, error => { }
        );

        // then
        expect( http.post ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    });

    it( 'Method postDataAndExtractResult SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'json', status: 200 });
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.postDataAndExtractResult( path, data );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value ).toBe( true );
            expect( mockJwtService.generateRequestOptions ).toHaveBeenCalled();
            expect( http.post ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        });
    });

    it( 'Method postDataAndExtractResult SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue(of('error'));

        // when
        underTest.postDataAndExtractResult( path, data ).subscribe(
            actual => { }, error => { }
        );

        // then
        expect( http.post ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    });

    it( 'Method postDataAndGetResponseStatus SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'json', status: 200 });
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.postDataAndGetResponseStatus( path, data );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value ).toBe( 200 );
            expect( mockJwtService.generateRequestOptions ).toHaveBeenCalled();
            expect( http.post ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        });
    });

    it( 'Method postDataAndGetResponseStatus SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue(of('error'));

        // when
        underTest.postDataAndGetResponseStatus( path, data ).subscribe(
            actual => { }, error => { }
        );

        // then
        expect( http.post ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    });

    it( 'Method postDataAndGetResponseStatusWithoutCatchError SHOULD return response status code WHEN called', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'json', status: 333 });
        const expected = 333;
        const jsonStringifiedData: any = '"data"';
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.postDataAndGetResponseStatusWithoutCatchError( path, data );

        // then
        actual.subscribe( value => {
            expect( http.post ).toHaveBeenCalledWith( 'http://localhost:8338/path', jsonStringifiedData, requestOptions );
            expect( value ).toEqual( expected );
        } );
    } );

    it( 'Method postDataAndGetResponseStatusWithoutCatchError SHOULD not call handle error WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue(of('error'));

        // when
        underTest.postDataAndGetResponseStatusWithoutCatchError( path, data ).subscribe(
            actual => { }, error => { }
        );

        // then
        expect( http.post ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).not.toHaveBeenCalled();
    } );

    it ( 'Method postDataAndGetResponseStatusWithoutJwt SHOULD return correct response status WHEN called', () => {
        // given
        const path = '/path';
        const data = 'data';
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'json', status: 200 });
        const expected = 200;
        spyOn( http, 'post' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );


        // when
        const actual = underTest.postDataAndGetResponseStatusWithoutJwt( path, data );

        // then
        actual.subscribe( value => {
            expect( http.post ).toHaveBeenCalled();
            expect( value ).toEqual( expected );
        } );
    });

    it ( 'Method postDataAndGetResponseStatusWithoutJwt SHOULD call handle error WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        spyOn( http, 'post' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' );


        // when
        underTest.postDataAndGetResponseStatusWithoutJwt( path, data ).subscribe(
            actual => { }, error => { }
        );

        // then
        expect( http.post ).toHaveBeenCalled();
        expect( underTest.handleError ).not.toHaveBeenCalled();
    });

    it( 'Method putDataAndExtractData SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'json', status: 200 });
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'put' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.putDataAndExtractData( path, data );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value ).toBe( 'json' );
            expect( mockJwtService.generateRequestOptions ).toHaveBeenCalled();
            expect( http.put ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        });
    });

    it( 'Method putDataAndExtractData SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'put' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue(of('error'));

        // when
        underTest.putDataAndExtractData( path, data ).subscribe(
            actual => { }, error => { }
        );

        // then
        expect( http.put ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    });

    it( 'Method putDataAndExtractResult SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'json', status: 200 });
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'put' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.putDataAndExtractResult( path, data );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value ).toBe( true );
            expect( mockJwtService.generateRequestOptions ).toHaveBeenCalled();
            expect( http.put ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        });
    });

    it( 'Method putDataAndExtractResult SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'put' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue(of('error'));

        // when
        underTest.putDataAndExtractResult( path, data ).subscribe(
            actual => { }, error => { }
        );

        // then
        expect( http.put ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    });

    it( 'Method putFormDataAndExtractResult SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const formData = new FormData();
        spyOn( mockJwtService, 'generateAuthorizationHeader' ).and.returnValue( of( new HttpHeaders( { 'Authorization': 'Bearer token' }) ) );
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'json', status: 200 });
        spyOn( http, 'put' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.putFormDataAndExtractResult( path, formData );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value ).toBe( true );
            expect( mockJwtService.generateAuthorizationHeader ).toHaveBeenCalled();
            expect( http.put ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        });
    });

    it( 'Method putFormDataAndExtractResult SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const formData = new FormData();
        spyOn( mockJwtService, 'generateAuthorizationHeader' ).and.returnValue( of( new HttpHeaders( { 'Authorization': 'Bearer token' }) ) );
        spyOn( http, 'put' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue(of('error'));

        // when
        underTest.putFormDataAndExtractResult( path, formData ).subscribe(
            actual => { }, error => { }
        );

        // then
        expect( http.put ).toHaveBeenCalled();
        expect( underTest.handleError ).toHaveBeenCalled();
    });

    it( 'Method deleteData SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'json', status: 200 });
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'delete' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.deleteData( path );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value ).toBe( true );
            expect( mockJwtService.generateRequestOptions ).toHaveBeenCalled();
            expect( http.delete ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        });
    });

    it( 'Method deleteData SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'delete' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue(of('error'));

        // when
        underTest.deleteData( path ).subscribe(
            actual => { }, error => { }
        );

        // then
        expect( http.delete ).toHaveBeenCalledWith( 'http://localhost:8338/path', requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    });

    it( 'Method postDataAndExtractResultWithoutJwt SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const formData = new FormData();
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'json', status: 200 });
        spyOn( http, 'post' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.postDataAndExtractResultWithoutJwt( path, formData );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value ).toBe( true );
            expect( http.post ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        });
    });

    it( 'Method postDataAndExtractResultWithoutJwt SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const formData = new FormData();
        const headerList: HttpHeaders = new HttpHeaders( { 'Content-Type': 'application/json' });
        spyOn( http, 'post' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue(of('error'));

        // when
        underTest.postDataAndExtractResultWithoutJwt( path, formData ).subscribe(
            actual => { }, error => { }
        );

        // then
        expect( http.post ).toHaveBeenCalled();
        expect( underTest.handleError ).toHaveBeenCalled();
    });

    it( 'Method postDataAndExtractDataWithoutJwt SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const formData = new FormData();
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'json', status: 200 });
        spyOn( http, 'post' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.postDataAndExtractDataWithoutJwt( path, formData );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value ).toBe( 'json' );
            expect( http.post ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        });
    });

    it( 'Method postDataAndExtractDataWithoutJwt SHOULD handle error WHEN error occurs', () => {
        // given
        const path = '/path';
        const formData = new FormData();
        const headerList: HttpHeaders = new HttpHeaders( { 'Content-Type': 'application/json' });
        spyOn( http, 'post' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue(of('error'));

        // when
        underTest.postDataAndExtractDataWithoutJwt( path, formData ).subscribe(
            actual => { }, error => { }
        );

        // then
        expect( http.post ).toHaveBeenCalled();
        expect( underTest.handleError ).toHaveBeenCalled();
    });

    it( 'Method handleError: SHOULD navigate to sign-in page WHEN received response status is 400 Bad Request', () => {
        // given
        const response = { status: 400, message: 'response message' };
        spyOn( mockRouter , 'navigate' );
        spyOn( errorLogService, 'handleErrorLog' );

        // when
        underTest.handleError( response );

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/sign-in'] );
        expect( errorLogService.handleErrorLog ).toHaveBeenCalledWith( 'response message' );
    });

    it( 'Method handleError: SHOULD return error without navigating to the sign-in page WHEN received response status is not 400 Bad Request', () => {
        // given
        const response = { status: 40, message: 'response message' };
        spyOn( mockRouter , 'navigate' );
        spyOn( errorLogService, 'handleErrorLog' );

        // when
        underTest.handleError( response );

        // then
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
        expect( errorLogService.handleErrorLog ).toHaveBeenCalledWith( 'response message' );
    });

    it( 'Method handleError SHOULD throw response WHEN given error', () => {
        // given
        const errorMock: Error = new Error( 'Custom error' );
        errorMock.stack = 'stack';
        spyOn( mockRouter, 'navigate' );
        spyOn( errorLogService, 'handleErrorLog' );

        // when
        const actual = underTest.handleError( errorMock );

        // then
        actual.subscribe(
            value => { fail(); },
            e => {
                expect( e ).toEqual( errorMock );
                expect( mockRouter.navigate ).not.toHaveBeenCalled();
                expect( errorLogService.handleErrorLog ).toHaveBeenCalledWith('stack');
            });
    });
});
