import { TestBed, inject } from '@angular/core/testing';
import { ResendActivationLinkComponent, AuthService, Email } from '../../../app';
import { Router } from '@angular/router';
import { TranslateService } from 'ng2-translate';
import { Observable } from 'rxjs/Observable';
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

describe( 'ResendActivationLinkComponent Test', () => {
    let underTest: ResendActivationLinkComponent;
    const mockAuthService = new MockAuthService();
    const mockTranslateService = new MockTranslateService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: TranslateService, useValue: mockTranslateService }
            ]
        } );
    } );

    beforeEach( inject( [AuthService, TranslateService],
        ( authService: AuthService,
            translateService: TranslateService ) => {
            underTest = new ResendActivationLinkComponent( authService, translateService );
        } ) );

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
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isBadRequest ).toBe( false );
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message when api call is not successful with error code 404', () => {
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
