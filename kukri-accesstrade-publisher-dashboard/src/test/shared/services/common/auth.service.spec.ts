import { async, inject, TestBed, } from '@angular/core/testing';
import { ApiService, AuthService, ErrorLogService, StringService } from '../../../../app';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';

export class MockApiService { }
export class MockHttp { }
export class MockErrorLogService {}

describe( 'AuthService Test', () => {
    let underTest: AuthService;
    let mockApiService: MockApiService;
    let stringService: StringService;

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [AuthService,
                { provide: HttpClient, useValue: new MockHttp() },
                { provide: ApiService, useValue: mockApiService },
                StringService,
                { provide: ErrorLogService, useValue: new MockErrorLogService() }
            ]
        });
    });

    beforeEach( inject( [AuthService, HttpClient, StringService, ErrorLogService], (
        authService: AuthService,
        httpInjection: HttpClient,
        stringServiceInjection: StringService,
        errorLogService: ErrorLogService
    ) => {
        stringService = stringServiceInjection;
        underTest = authService;
    }) );

    afterEach(() => {
        localStorage.clear();
    });

    it( 'Method signIn SHOULD return correct credentials WHEN called', async(() => {
        // given
        const id = 'TestId';
        const lowerCaseId = 'testid';
        const password = 'password';
        const hashMd5 = 'hashMd5';
        const hashSha256 = 'hashSha256';
        const credentials = 'credentials';
        const correlationId = 'correlationId';
        const countryCode = 'MY';
        const isGlobal = false;
        spyOn( stringService, 'hashSha256' ).and.returnValue( of( hashSha256 ) );
        spyOn( stringService, 'hashMd5' ).and.returnValue( hashMd5 );
        spyOn( underTest, 'authenticate' ).and.returnValue( of( credentials ) );

        // when
        const actual = underTest.signIn( id, password, correlationId, countryCode, isGlobal );

        // then
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            expect( value ).toBe( credentials );
            expect( stringService.hashMd5 ).toHaveBeenCalledWith( password );
            expect( stringService.hashSha256 ).toHaveBeenCalledWith( lowerCaseId + ':' + hashMd5 );
            expect( underTest.authenticate ).toHaveBeenCalledWith( id, hashSha256, correlationId, countryCode, isGlobal );
        });
    }) );
});
