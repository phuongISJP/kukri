import { TestBed, inject, async, } from '@angular/core/testing';
import { MockBackend } from '@angular/http/testing';
import { AuthService, StringService, ApiService } from '../../../../app';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';

export class MockApiService { }
export class MockHttp {
    get( path: string ): Observable<any> {
        return of( '' );
    }
}

describe( 'AuthService Test', () => {
    const accountId = 'accountId';
    const userUid = 'userUid';
    const secretKey = 'secretKey';

    let underTest: AuthService;
    let mockApiService: MockApiService;
    let stringService: StringService;
    let http: HttpClient;

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [AuthService,
                { provide: HttpClient, useValue: new MockHttp() },
                StringService,
                { provide: ApiService, useValue: mockApiService }
            ]
        });
    });

    beforeEach( inject( [AuthService, HttpClient, StringService], (
        authService: AuthService,
        httpInjection: HttpClient,
        stringServiceInjection: StringService
    ) => {
        http = httpInjection;
        stringService = stringServiceInjection;
        underTest = authService;
    }) );

    afterEach(() => {
        localStorage.clear();
    });

    it( 'Method signIn SHOULD return correct credentials WHEN called', async(() => {
        // given
        let id = 'id';
        let password = 'password';
        let hashMd5 = 'hashMd5';
        let hashSha256 = 'hashSha256';
        let credentials = 'credentials';
        spyOn( stringService, 'hashSha256' ).and.returnValue( of( hashSha256 ) );
        spyOn( stringService, 'hashMd5' ).and.returnValue( hashMd5 );
        spyOn( underTest, 'authenticate' ).and.returnValue( of( credentials ) );

        // when
        let actual = underTest.signIn( id, password );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value ).toBe( credentials );
            expect( stringService.hashMd5 ).toHaveBeenCalledWith( password );
            expect( stringService.hashSha256 ).toHaveBeenCalledWith( id + ':' + hashMd5 );
            expect( underTest.authenticate ).toHaveBeenCalledWith( id, hashSha256 );
        });
    }) );

    it( 'Method authenticate SHOULD return correct credentials WHEN no error occurs', async(() => {
        // given
        let id = 'id';
        let authorization = 'authorization';
        let expectedJson = { accountId: 'ai', userUid: 'uu', secretKey: 'sk' };
        let responseMock = new HttpResponse( { body: expectedJson });
        spyOn( http, 'get' ).and.returnValue( of( responseMock ) );

        // when
        let actual = underTest.authenticate( id, authorization );

        // then
        actual.subscribe( value => {
            expect( localStorage.getItem( accountId ) ).toBe( 'ai' );
            expect( localStorage.getItem( userUid ) ).toBe( 'uu' );
            expect( localStorage.getItem( secretKey ) ).toBe( 'sk' );
        });
    }) );

    it( 'Method authenticate SHOULD handle error WHEN error occurs', () => {
        // given
        let id = 'id';
        let authorization = 'authorization';
        spyOn( http, 'get' ).and.returnValue( throwError('') );

        // when
        let actual = underTest.authenticate( id, authorization );

        // then
        actual.subscribe(
                value => {
                    fail();
                },
                error => {
                    expect( error ).toBeNull();
                } );
    });

    it( 'Method isSignedIn SHOULD return true WHEN target localStorage is not empty', () => {
        // given
        let expected = true;
        localStorage.setItem( accountId, 'ai' );
        localStorage.setItem( userUid, 'uu' );
        localStorage.setItem( secretKey, 'sk' );

        // when
        let actual = underTest.isSignedIn();

        // then
        expect( actual ).not.toBeNull();
        expect( actual ).toBe( expected );
    });

    it( 'Method isSignedIn SHOULD return false WHEN accountId is empty', () => {
        // given
        let expected = false;
        localStorage.setItem( userUid, 'uu' );
        localStorage.setItem( secretKey, 'sk' );

        // when
        let actual = underTest.isSignedIn();

        // then
        expect( actual ).not.toBeNull();
        expect( actual ).toBe( expected );
    });

    it( 'Method isSignedIn SHOULD return false WHEN accountId is empty', () => {
        // given
        let expected = false;
        localStorage.setItem( accountId, 'ai' );
        localStorage.setItem( secretKey, 'sk' );

        // when
        let actual = underTest.isSignedIn();

        // then
        expect( actual ).not.toBeNull();
        expect( actual ).toBe( expected );
    });

    it( 'Method isSignedIn SHOULD return false WHEN accountId is empty', () => {
        // given
        let expected = false;
        localStorage.setItem( accountId, 'ai' );
        localStorage.setItem( userUid, 'uu' );

        // when
        let actual = underTest.isSignedIn();

        // then
        expect( actual ).not.toBeNull();
        expect( actual ).toBe( expected );
    });

    it( 'Method signOut SHOULD remove local storage items WHEN called', () => {
        // given
        localStorage.setItem( accountId, 'ai' );
        localStorage.setItem( userUid, 'uu' );
        localStorage.setItem( secretKey, 'sk' );

        // when
        underTest.signOut();

        // then
        expect( localStorage.getItem( accountId ) ).toBeNull();
        expect( localStorage.getItem( userUid ) ).toBeNull();
        expect( localStorage.getItem( secretKey ) ).toBeNull();
    });
});
