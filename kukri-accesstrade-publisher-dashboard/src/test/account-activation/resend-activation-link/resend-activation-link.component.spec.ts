import { TestBed, inject } from '@angular/core/testing';
import {
    ResendActivationLinkComponent,
    AuthService,
    Email,
    LocalStorageService,
    PublisherAccountService,
    localStorageName
} from '../../../app';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import {
    Response,
    ResponseOptions,
} from '@angular/http'

class MockTranslateService {
    onLangChange: Observable<any> = null;
}

class MockAuthService {
    resendActivationLinkByEmail( email: Email ): Observable<any> { return null };
}

class MockLocalStorageService {
    getStringItem( key: string ) {
        return null
    };
}

class MockPublisherAccountService {
    getEmail(): Observable<any> { return null };
}

describe( 'ResendActivationLinkComponent Test', () => {
    let underTest: ResendActivationLinkComponent;
    const mockAuthService = new MockAuthService();
    const mockTranslateService = new MockTranslateService();
    let mockLocalStorageService = new MockLocalStorageService();
    const mockPublisherAccountService = new MockPublisherAccountService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
            ]
        } );
    } );

    beforeEach( inject( [AuthService, TranslateService, LocalStorageService, PublisherAccountService],
        ( authService: AuthService,
            translateService: TranslateService,
            localStorageService: LocalStorageService,
            publisherAccountService: PublisherAccountService) => {
            underTest = new ResendActivationLinkComponent( authService, translateService, localStorageService, publisherAccountService );
        } ) );

    it( 'Method ngOnInit SHOULD set correct email WHEN userUid and secretKey is not null and API call is successful', () => {
        // given
        const userUid = 'userUid';
        const secretKey = 'secretKey';
        const email = 'email';
        createMockLocalStorageServiceSpy(userUid, secretKey);
        spyOn( mockPublisherAccountService, 'getEmail' ).and.returnValue( Observable.of( email ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.email.email ).toEqual( email );
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( localStorageName.userUid );
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( localStorageName.secretKey );
        expect( mockPublisherAccountService.getEmail ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD not set email WHEN userUid and secretKey is not null and API call is not successful with error code 404', () => {
        // given
        const userUid = 'userUid';
        const secretKey = 'secretKey';
        createMockLocalStorageServiceSpy(userUid, secretKey);
        spyOn( mockPublisherAccountService, 'getEmail' ).and.returnValue( Observable.throwError( '' ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.email.email ).toBeUndefined();
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( localStorageName.userUid );
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( localStorageName.secretKey );
        expect( mockPublisherAccountService.getEmail ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD not call getEmail WHEN userUid is null', () => {
        // given
        const userUid = null;
        const secretKey = 'secretKey';
        createMockLocalStorageServiceSpy(userUid, secretKey);
        spyOn( mockPublisherAccountService, 'getEmail' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.email.email ).toBeUndefined();
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( localStorageName.userUid );
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( localStorageName.secretKey );
        expect( mockPublisherAccountService.getEmail ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD not call getEmail WHEN userUid is not null and secretKey is null', () => {
        // given
        const userUid = 'userUid';
        const secretKey = null;
        createMockLocalStorageServiceSpy(userUid, secretKey);
        spyOn( mockPublisherAccountService, 'getEmail' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.email.email ).toBeUndefined();
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( localStorageName.userUid );
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( localStorageName.secretKey );
        expect( mockPublisherAccountService.getEmail ).not.toHaveBeenCalled();
    } );
 
    it( 'Method resendActivationLinkEmail SHOULD send activation link email WHEN API call is successful', () => {
        // given
        const email = new Email();
        email.email = "email";
        underTest.email = email;
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        spyOn( mockAuthService, 'resendActivationLinkByEmail' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowingSuccessMessage ).toBe( true );
        expect( underTest.isIncorrectEmail ).toBe( false );
        expect( mockAuthService.resendActivationLinkByEmail ).toHaveBeenCalledWith( email );
        expect( underTest.isBadRequest ).toBe( false );
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message when error in API call', () => {
        // given
        const email = new Email();
        email.email = "email";
        underTest.email = email;
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 404;
        spyOn( mockAuthService, 'resendActivationLinkByEmail' ).and.returnValue( Observable.throw( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowingSuccessMessage ).toBe( false );
        expect( underTest.isIncorrectEmail ).toBe( true );
        expect( mockAuthService.resendActivationLinkByEmail ).toHaveBeenCalledWith( email );
        expect( underTest.isBadRequest ).toBe( false );
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message when api call is not successful with error code 500', () => {
        // given
        const email = new Email();
        email.email = "email";
        underTest.email = email;
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 500;
        spyOn( mockAuthService, 'resendActivationLinkByEmail' ).and.returnValue( Observable.throw( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowingSuccessMessage ).toBe( false );
        expect( underTest.isIncorrectEmail ).toBe( false );
        expect( mockAuthService.resendActivationLinkByEmail ).toHaveBeenCalledWith( email );
        expect( underTest.isBadRequest ).toBe( true );
    } );

    function createMockLocalStorageServiceSpy( userUid: String, secretKey: String ): void {
        spyOn( mockLocalStorageService, 'getStringItem' ).and.callFake(( key: string ) => {
            if ( key == localStorageName.userUid ) {
                return userUid;
            } else if ( localStorageName.secretKey ) {
                return secretKey;
            }
        } );
    }

} );
