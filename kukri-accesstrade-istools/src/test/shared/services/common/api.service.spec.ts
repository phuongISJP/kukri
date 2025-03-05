import { TestBed, inject, async, } from '@angular/core/testing';
import { ApiService, StringService, JwtService, FileService } from '../../../../app';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { HttpCancelService } from 'src/app/shared/services/common/http-cancel.service';

export class MockJwtService {
    generateRequestOptions(): Observable<any> {
        return null;
    }

    generateAuthorizationHeader(): Observable<any> {
        return null;
    }

    generateOptionsDragDrop( options: any ): Observable<any> {
        return null;
    }
}

export class MockRouter {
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
    const mockJwtService = new MockJwtService();
    let stringService: StringService;
    let httpCancelService: HttpCancelService;
    let fileService: FileService;
    let http: HttpClient;
    const mockRouter = new MockRouter();
    const baseUrl = 'http://localhost:8338';

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ApiService, FileService, StringService, HttpCancelService,
                { provide: HttpClient, useValue: new MockHttp() },
                { provide: JwtService, useValue: mockJwtService },
                { provide: Router, useValue: mockRouter },
            ]
        } );
    } );

    beforeEach( inject( [ApiService, FileService, HttpClient, StringService, HttpCancelService], (
        apiService: ApiService,
        fileServiceInjection: FileService,
        httpInjection: HttpClient,
        stringServiceInjection: StringService,
        httpCancelServiceInjection: HttpCancelService
    ) => {
        http = httpInjection;
        stringService = stringServiceInjection;
        fileService = fileServiceInjection;
        underTest = apiService;
        httpCancelService = httpCancelServiceInjection;
        spyOn( underTest, 'getBaseApiUrl' ).and.returnValue( baseUrl );
    } ) );

    it( 'Method getData SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'json' } );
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
        } );
    } );

    it( 'Method getData SHOULD call handle error WHEN error occurs', async( () => {
        // given
        const path = '/path';
        const requestOptions = { headers: new HttpHeaders() };
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'get' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.getData( path ).subscribe( value => {
        }, error => {
        } );

        // then
        expect( http.get ).toHaveBeenCalledWith( 'http://localhost:8338/path', requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } ) );

    it( 'Method getBinaryFileData SHOULD call downloadBinaryFile WHEN no error occurs', () => {
        // given
        const path = '/path';
        const fileName = 'fileName';
        const fileType = 'fileType';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'test' } );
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
        } );
    } );

    it( 'Method getBinaryFileData SHOULD call downloadBinaryFile WHEN error occurs', async( () => {
        // given
        const path = '/path';
        const fileName = 'fileName';
        const fileType = 'fileType';
        const requestOptions = { headers: new HttpHeaders() };
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'get' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );
        spyOn( fileService, 'downloadBinaryFile' ).and.stub();

        // when
        underTest.getBinaryFileData( path, fileName, fileType ).subscribe(
            actual => {
            }, error => {
            }
        );

        // then
        expect( http.get ).toHaveBeenCalledWith( 'http://localhost:8338/path', requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
        expect( fileService.downloadBinaryFile ).not.toHaveBeenCalled();
    } ) );

    it( 'Method postDataAndExtractData SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( { body: { json: 'json' } } );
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
        } );
    } );

    it( 'Method postDataAndExtractData SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders() };
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'test' } );
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.postDataAndExtractData( path, data ).subscribe(
            actual => {
            }, error => {
            }
        );

        // then
        expect( http.post ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method postDataAndExtractDataWithStatus SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.postDataAndExtractDataWithStatus( path, data );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value.data ).toBe( 'json' );
            expect( responseMock.status ).toEqual(200);
            expect( mockJwtService.generateRequestOptions ).toHaveBeenCalled();
            expect( http.post ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        } );
    } );

    it( 'Method postDataAndExtractDataWithStatus SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders() };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.postDataAndExtractDataWithStatus( path, data ).subscribe(
            actual => {
            }, error => {
            }
        );

        // then
        expect( http.post ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method postDataAndExtractResult SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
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
        } );
    } );

    it( 'Method postDataAndExtractResult SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders() };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.postDataAndExtractResult( path, data ).subscribe(
            actual => {
            }, error => {
            }
        );

        // then
        expect( http.post ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );


    it( 'Method postDataAndGetResponseStatus SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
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
        } );
    } );

    it( 'Method postDataAndGetResponseStatus SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders() };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'post' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.postDataAndGetResponseStatus( path, data ).subscribe(
            actual => {
            }, error => {
            }
        );

        // then
        expect( http.post ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method putDataAndExtractData SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'put' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.putDataAndExtractData( path, data );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value.body ).toBe( 'json' );
            expect( mockJwtService.generateRequestOptions ).toHaveBeenCalled();
            expect( http.put ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        } );
    } );

    it( 'Method putDataAndExtractData SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders() };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'put' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.putDataAndExtractData( path, data ).subscribe(
            actual => {
            }, error => {
            }
        );

        // then
        expect( http.put ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method putDataDragDrop SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const formData = new FormData();
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        spyOn( mockJwtService, 'generateOptionsDragDrop' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'put' ).and.returnValue( throwError( '' ) );
        spyOn( httpCancelService, 'onCancelPendingRequests' ).and.stub();
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        const actual = underTest.putDataDragDrop( path, formData );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( mockJwtService.generateOptionsDragDrop ).toHaveBeenCalled();
            expect( http.put ).toHaveBeenCalled();
            expect( httpCancelService.onCancelPendingRequests ).toHaveBeenCalled();
            expect( underTest.handleError ).toHaveBeenCalled();
        } );
    } );

    it( 'Method putDataAndExtractResult SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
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
        } );
    } );

    it( 'Method putDataAndExtractResult SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders() };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'put' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.putDataAndExtractResult( path, data ).subscribe(
            actual => {
            }, error => {
            }
        );

        // then
        expect( http.put ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method putFormDataAndExtractResult SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const formData = new FormData();
        spyOn( mockJwtService, 'generateAuthorizationHeader' ).and.returnValue( of( new HttpHeaders( { Authorization: 'Bearer token' } ) ) );
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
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
        } );
    } );

    it( 'Method putFormDataAndExtractResult SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const formData = new FormData();
        const headers = new HttpHeaders( { Authorization: 'Bearer token' } );
        spyOn( mockJwtService, 'generateAuthorizationHeader' ).and.returnValue( of( new HttpHeaders( { Authorization: 'Bearer token' } ) ) );
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
        spyOn( http, 'put' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.putFormDataAndExtractResult( path, formData ).subscribe(
            actual => {
            }, error => {
            }
        );

        // then
        expect( http.put ).toHaveBeenCalled();
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method deleteData SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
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
        } );
    } );

    it( 'Method deleteData SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const requestOptions = { headers: new HttpHeaders() };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'delete' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.deleteData( path ).subscribe(
            actual => {
            }, error => {
            }
        );

        // then
        expect( http.delete ).toHaveBeenCalledWith( 'http://localhost:8338/path', requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method postDataAndExtractResultWithoutJwt SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const formData = new FormData();
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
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
        } );
    } );

    it( 'Method postDataAndExtractResultWithoutJwt SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const formData = new FormData();
        const headerList: HttpHeaders = new HttpHeaders( { 'Content-Type': 'application/json' } );
        const requestOptions = { headers: headerList, observe: 'response' };
        spyOn( http, 'post' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.postDataAndExtractResultWithoutJwt( path, formData ).subscribe(
            actual => {
            }, error => {
            }
        );

        // then
        expect( http.post ).toHaveBeenCalled();
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method handleError SHOULD throw response WHEN given error', () => {
        // given
        const correlationId = 'correlationId';
        const error = new Error();
        error.stack = 'stack';

        // when
        const actual = underTest.handleError( error, correlationId );

        // then
        actual.subscribe(
            value => {
                fail();
            },
            e => {
                expect( e ).toEqual( error );
            } );
    } );

    it( 'Method postFormDataAndExtractResult SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const formData = new FormData();
        spyOn( mockJwtService, 'generateAuthorizationHeader' ).and.returnValue( of( new HttpHeaders( { Authorization: 'Bearer token' } ) ) );
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
        spyOn( http, 'post' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.postFormDataAndExtractResult( path, formData );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value ).toBe( true );
            expect( mockJwtService.generateAuthorizationHeader ).toHaveBeenCalled();
            expect( http.post ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        } );
    } );

    it( 'Method postFormDataAndExtractResult SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const formData = new FormData();
        spyOn( mockJwtService, 'generateAuthorizationHeader' ).and.returnValue( of( new HttpHeaders( { Authorization: 'Bearer token' } ) ) );
        spyOn( http, 'post' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.postFormDataAndExtractResult( path, formData ).subscribe(
            actual => {
            }, error => {
            }
        );

        // then
        expect( http.post ).toHaveBeenCalled();
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method putDataAndExtractDataWithStatus SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'put' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.putDataAndExtractDataWithStatus( path, data );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value.data ).toBe( 'json' );
            expect( value.isStatusOk ).toBe( true );
            expect( mockJwtService.generateRequestOptions ).toHaveBeenCalled();
            expect( http.put ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        } );
    } );

    it( 'Method putDataAndExtractDataWithStatus SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders() };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'put' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.putDataAndExtractDataWithStatus( path, data ).subscribe(
            actual => {
            }, error => {
            }
        );

        // then
        expect( http.put ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method putDataAndGetResponseStatus SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders(), observe: 'response' };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'put' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'handleError' );

        // when
        const actual = underTest.putDataAndGetResponseStatus( path, data );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value ).toBe( 200 );
            expect( mockJwtService.generateRequestOptions ).toHaveBeenCalled();
            expect( http.put ).toHaveBeenCalled();
            expect( underTest.handleError ).not.toHaveBeenCalled();
        } );
    } );

    it( 'Method putDataAndGetResponseStatus SHOULD return correct data WHEN error occurs', () => {
        // given
        const path = '/path';
        const data = 'data';
        const requestOptions = { headers: new HttpHeaders() };
        const responseMock: HttpResponse<any> = new HttpResponse( {
            body: 'json',
            status: 200
        } );
        spyOn( mockJwtService, 'generateRequestOptions' ).and.returnValue( of( requestOptions ) );
        spyOn( http, 'put' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.putDataAndGetResponseStatus( path, data ).subscribe(
            actual => {
            }, error => {
            }
        );

        // then
        expect( http.put ).toHaveBeenCalledWith( 'http://localhost:8338/path', JSON.stringify( data ), requestOptions );
        expect( underTest.handleError ).toHaveBeenCalled();
    } );
} );
