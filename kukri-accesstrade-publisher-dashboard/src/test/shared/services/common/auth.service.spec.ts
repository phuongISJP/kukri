import { async, inject, TestBed, } from '@angular/core/testing';
import { ApiService, AuthService, ErrorLogService, StringService } from '../../../../app';
import { HttpClient } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { Observable, of } from 'rxjs';

export class MockApiService { }
export class MockHttp { }
export class MockErrorLogService {
    handleErrorLog() {}
}

export class MockStore {
    dispatch() {
    }

    select(): Observable<any> {
        return of( null );
    }
}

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
                { provide: ErrorLogService, useValue: new MockErrorLogService() },
                { provide: Store, useValue: new MockStore() }
            ]
        });
    });

    beforeEach( inject( [AuthService, HttpClient, StringService, ErrorLogService, Store], (
        authService: AuthService,
        httpInjection: HttpClient,
        stringServiceInjection: StringService,
        errorLogService: ErrorLogService,
        store: Store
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

    it( 'Method signOut SHOULD clear session storage via Store action WHEN called', () => {
        // given
        const mockStore = TestBed.inject(Store) as any;
        spyOn(mockStore, 'dispatch');

        // when
        underTest.signOut();

        // then
        expect(mockStore.dispatch).toHaveBeenCalledWith(jasmine.objectContaining({
            type: '[Filter Preferences] Clear Session Storage'
        }));
    });

    it('Getter/Setter initialUrl SHOULD work', () => {
        underTest.setInitialUrl = 'abc';
        expect(underTest.getInitialUrl).toBe('abc');
    });

    it('isSignedIn SHOULD reflect localStorage presence', () => {
        expect(underTest.isSignedIn()).toBeFalsy();
        localStorage.setItem('accountId', '1');
        localStorage.setItem('userUid', 'u');
        localStorage.setItem('secretKey', 's');
        expect(underTest.isSignedIn()).toBeTruthy();
    });

    it('saveAuthInfo SHOULD write keys', () => {
        const resp = { accountId: '1', userUid: 'u', secretKey: 's' } as any;
        const result = (underTest as any).saveAuthInfo(resp);
        expect(localStorage.getItem('accountId')).toBe('1');
        expect(localStorage.getItem('userUid')).toBe('u');
        expect(localStorage.getItem('secretKey')).toBe('s');
        expect(result).toBe('');
    });

    it('handleError SHOULD call ErrorLogService and preserve correlation id', (done) => {
        const errService = TestBed.inject(ErrorLogService) as any;
        spyOn(errService, 'handleErrorLog');
        const correlationId = 'CID-1';
        const httpError: any = { message: 'bad' };
        (underTest as any).handleError(httpError, correlationId).subscribe({
            error: (e: any) => {
                expect(errService.handleErrorLog).toHaveBeenCalled();
                expect(e.message.includes(correlationId)).toBeTruthy();
                done();
            }
        });
    });

    it( 'Method signOut SHOULD clear expected localStorage items WHEN called', () => {
        // given
        localStorage.setItem('accountId', 'id');
        localStorage.setItem('userUid', 'uid');
        localStorage.setItem('secretKey', 'secret');
        localStorage.setItem('zoneId', 'zone');
        localStorage.setItem('currentSiteId', 'site');
        localStorage.setItem('customReport', '1');
        localStorage.setItem('dailyReport', '1');
        localStorage.setItem('monthlyReport', '1');
        localStorage.setItem('conversionReport', '1');
        localStorage.setItem('creativeReport', '1');
        localStorage.setItem('campaignReport', '1');
        localStorage.setItem('monthlyDeviceReport', '1');
        localStorage.setItem('dailyDeviceReport', '1');
        localStorage.setItem('summaryReport', '1');
        localStorage.setItem('refereeReport', '1');
        localStorage.setItem('urlsShowing', '1');
        localStorage.setItem('otpToken', 'token');
        spyOn(localStorage, 'removeItem').and.callThrough();

        // when
        underTest.signOut();

        // then
        expect(localStorage.removeItem).toHaveBeenCalledWith('accountId');
        expect(localStorage.removeItem).toHaveBeenCalledWith('userUid');
        expect(localStorage.removeItem).toHaveBeenCalledWith('secretKey');
        expect(localStorage.removeItem).toHaveBeenCalledWith('zoneId');
        expect(localStorage.removeItem).toHaveBeenCalledWith('currentSiteId');
        expect(localStorage.removeItem).toHaveBeenCalledWith('customReport');
        expect(localStorage.removeItem).toHaveBeenCalledWith('dailyReport');
        expect(localStorage.removeItem).toHaveBeenCalledWith('monthlyReport');
        expect(localStorage.removeItem).toHaveBeenCalledWith('conversionReport');
        expect(localStorage.removeItem).toHaveBeenCalledWith('creativeReport');
        expect(localStorage.removeItem).toHaveBeenCalledWith('campaignReport');
        expect(localStorage.removeItem).toHaveBeenCalledWith('monthlyDeviceReport');
        expect(localStorage.removeItem).toHaveBeenCalledWith('dailyDeviceReport');
        expect(localStorage.removeItem).toHaveBeenCalledWith('summaryReport');
        expect(localStorage.removeItem).toHaveBeenCalledWith('refereeReport');
        expect(localStorage.removeItem).toHaveBeenCalledWith('urlsShowing');
        expect(localStorage.removeItem).toHaveBeenCalledWith('otpToken');
    });

    it('Method signOut SHOULD dispatch clearSessionStorage action WHEN called', () => {
        // given
        const mockStore = TestBed.inject(Store) as any;
        spyOn(mockStore, 'dispatch').and.stub();
        spyOn(localStorage, 'removeItem').and.stub();

        // when
        underTest.signOut();

        // then
        expect(mockStore.dispatch).toHaveBeenCalledWith(
            jasmine.objectContaining({
                type: '[Filter Preferences] Clear Session Storage'
            })
        );
    });
});
