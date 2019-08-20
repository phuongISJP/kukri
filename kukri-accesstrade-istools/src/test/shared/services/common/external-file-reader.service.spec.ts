import { inject, TestBed } from '@angular/core/testing';
import { Http, Response, BaseResponseOptions } from '@angular/http';
import { ExternalFileReaderService } from '../../../../app';
import { Observable } from 'rxjs';

export class MockHttp {
    get( path: string ) { }
}

describe( 'ExternalFileReaderService Test', () => {
    let underTest: ExternalFileReaderService;
    let http: Http;
    const mockHttp = new MockHttp();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                ExternalFileReaderService,
                { provide: Http, useValue: mockHttp },
            ]
        });
    });

    beforeEach( inject( [ExternalFileReaderService, Http], (
        externalFileReaderService: ExternalFileReaderService, httpInjection: Http ) => {
        underTest = externalFileReaderService;
        http = httpInjection;
    }) );

    it( 'Method read SHOULD work correctly WHEN no error occurs', () => {
        // given
        const path = 'path';
        const content = 'content';
        const response = new Response( new BaseResponseOptions().merge( { body: content }) );
        spyOn( http, 'get' ).and.returnValue( Observable.of( response ) );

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
        spyOn( http, 'get' ).and.returnValue( Observable.throw( error ) );

        // when
        const actual = underTest.read( path );

        // then
        actual.subscribe( null, value => {
            expect( value ).toBe( error );
        });
    });
});
