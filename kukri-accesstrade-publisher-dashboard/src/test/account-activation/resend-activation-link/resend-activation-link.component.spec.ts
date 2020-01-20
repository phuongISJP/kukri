import { TestBed, inject } from '@angular/core/testing';
import {
    ResendActivationLinkComponent,
    AuthService,
    Email,
    PublisherAccountService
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
    isSignedIn(): boolean {
        return null;
    }
}

class MockPublisherAccountService {
    getEmail(): Observable<any> { return null };
}

describe( 'ResendActivationLinkComponent Test', () => {
    let underTest: ResendActivationLinkComponent;
    const mockAuthService = new MockAuthService();
    const mockTranslateService = new MockTranslateService();
    const mockPublisherAccountService = new MockPublisherAccountService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
            ]
        } );
    } );

    beforeEach( inject( [AuthService, TranslateService, PublisherAccountService],
        ( authService: AuthService,
            translateService: TranslateService,
            publisherAccountService: PublisherAccountService) => {
            underTest = new ResendActivationLinkComponent( authService, translateService, publisherAccountService );
        } ) );

    it( 'Method ngOnInit SHOULD set correct email WHEN user is singed-in and API call is successful', () => {
        // given
        const email = 'email';
        spyOn( mockAuthService, 'isSignedIn' ).and.returnValue( true );
        spyOn( mockPublisherAccountService, 'getEmail' ).and.returnValue( Observable.of( email ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.email.email ).toEqual( email );
        expect( mockAuthService.isSignedIn ).toHaveBeenCalled( );
        expect( mockPublisherAccountService.getEmail ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD not set email WHEN user is signed-in and error in API call', () => {
        // given
        spyOn( mockAuthService, 'isSignedIn' ).and.returnValue( true );
        spyOn( mockPublisherAccountService, 'getEmail' ).and.returnValue( Observable.throwError( '' ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.email.email ).toBeUndefined();
        expect( mockAuthService.isSignedIn ).toHaveBeenCalled( );
        expect( mockPublisherAccountService.getEmail ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD not call getEmail WHEN user is not signed-in', () => {
        // given
        spyOn( mockAuthService, 'isSignedIn' ).and.returnValue( false );
        spyOn( mockPublisherAccountService, 'getEmail' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.email.email ).toBeUndefined();
        expect( mockAuthService.isSignedIn ).toHaveBeenCalled( );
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

    it( 'Method resendActivationLinkEmail SHOULD show error message WHEN api call is not successful with error code 404', () => {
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

} );
