import { inject, TestBed } from '@angular/core/testing';
import { HttpClient, HttpResponse, } from '@angular/common/http';
import { ExternalFileReaderService } from '../../../../app';
import { Observable, of, throwError } from 'rxjs';

export class MockHttp {
    get( path: string ) { }
}

describe( 'ExternalFileReaderService Test', () => {
    let underTest: ExternalFileReaderService;
    let http: HttpClient;
    const mockHttp = new MockHttp();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                ExternalFileReaderService,
                { provide: HttpClient, useValue: mockHttp },
            ]
        });
    });

    beforeEach( inject( [ExternalFileReaderService, HttpClient], (
        externalFileReaderService: ExternalFileReaderService, httpInjection: HttpClient ) => {
        underTest = externalFileReaderService;
        http = httpInjection;
    }) );

    it( 'Method read SHOULD work correctly WHEN no error occurs', () => {
        // given
        const path = 'path';
        const content = 'content';
        const response: HttpResponse<string> = new HttpResponse<string>({body: content});
        spyOn( http, 'get' ).and.returnValue( of( response ) );

        // when
        const actual = underTest.read( path );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( content );
        });
    });
    it( 'Method read SHOULD handle error WHEN error occurs', () => {
        // given
        const path = 'path';
        const content = 'content';
        const error = new Error();
        spyOn( http, 'get' ).and.returnValue( throwError( error ) );

        // when
        const actual = underTest.read( path );

        // then
        actual.subscribe( null, value => {
            expect( value ).toBe( error );
        });
    });
});
