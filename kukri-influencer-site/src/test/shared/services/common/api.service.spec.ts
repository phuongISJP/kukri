import { async, inject, TestBed, } from '@angular/core/testing';
import { ApiService } from '../../../../app';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';

export class MockRouter {
    navigate( commands: any[] ): Promise<boolean> {
        return null;
    }
}

export class MockHttp {
    get( path: string ): Observable<any> {
        return of( '' );
    }
}

describe( 'ApiService Test', () => {
    let underTest: ApiService;
    let http: HttpClient;
    let mockRouter = new MockRouter();
    const baseUrl = 'http://localhost:8338';

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [ApiService,
                { provide: HttpClient, useValue: new MockHttp() },
                { provide: Router, useValue: mockRouter }]
        });
    });

    beforeEach( inject( [ApiService, HttpClient, Router], (
        apiService: ApiService,
        httpInjection: HttpClient,
        routerInjection: Router
    ) => {
        http = httpInjection;
        underTest = apiService;
        mockRouter = routerInjection;

        spyOn( underTest, 'getBaseApiUrl' ).and.returnValue( baseUrl );
    }) );

    it( 'Method getData SHOULD return correct data WHEN no error occurs', () => {
        // given
        const path = '/path';
        const responseMock: HttpResponse<any> = new HttpResponse( { body: 'json' });
        const countryCode = 'ID';
        spyOn( underTest, 'handleError' );
        spyOn( http, 'get' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'getDomainExtension').and.returnValue('');

        // when
        const actual = underTest.getData( path, countryCode );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value ).toBe( responseMock );
            expect( underTest.handleError ).not.toHaveBeenCalled();
        });
    });

    it( 'Method getData SHOULD call handle error WHEN error occurs', async(() => {
        // given
        const path = '/path';
        const countryCode = 'ID';
        spyOn( http, 'get' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'generateRequestOptions' ).and.returnValue( {} );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );
        spyOn( underTest, 'getDomainExtension').and.returnValue('');

        // when
        underTest.getData( path, countryCode ).subscribe( value => { }, error => { });

        // then
        expect( http.get ).toHaveBeenCalledWith( 'http://localhost:8338/path', {} );
        expect( underTest.handleError ).toHaveBeenCalled();
    }) );

    it( 'Method handleError SHOULD throw response WHEN given error', () => {
        // given
        const correlationId = 'correlationId';
        const error = new Error();
        error.stack = 'stack';

        // when
        const actual = underTest.handleError( error, correlationId );

        // then
        actual.subscribe(
            value => { fail(); },
            e => {
                expect( e ).toEqual( error );
            });
    });

    it( 'Method getDomainExtension SHOULD throw response WHEN given error', () => {
        // given
        const countryCode = 'ID';
        spyOn( underTest, 'isDomainExtensionRequired' ).and.returnValue( false );

        // when
        const actual = underTest.getDomainExtension( countryCode );

        // then
        expect( actual ).toBe( '' );
    });

    it( 'Method getDomainExtension SHOULD throw response WHEN given error', () => {
        // given
        const countryCode = 'ID';
        spyOn( underTest, 'isDomainExtensionRequired' ).and.returnValue( true );

        // when
        const actual = underTest.getDomainExtension( countryCode );

        // then
        expect( actual ).toBe( '.global' );
    });
});
