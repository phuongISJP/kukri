import { TestBed, inject, async, } from '@angular/core/testing';
import { AuthService, StringService, ApiService, ErrorLogService } from '../../../../app';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';

export class MockApiService { }
export class MockHttp { }
export class MockErrorLogService {}

describe( 'AuthService Test', () => {
    let underTest: AuthService;
    let mockApiService: MockApiService;
    let stringService: StringService;
    let mockErrorLogService: MockErrorLogService;
    let http: HttpClient;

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
        http = httpInjection;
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
