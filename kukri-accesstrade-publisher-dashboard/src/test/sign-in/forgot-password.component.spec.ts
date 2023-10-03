import {ForgotPasswordComponent} from "../../app/sign-in/forgot-password/forgot-password.component";
import {inject, TestBed} from "@angular/core/testing";
import {AuthService, Item, localStorageName, LocalStorageService} from "../../app";
import {Router} from "@angular/router";
import {MockAuthService, MockLocalStorageService, MockRouter} from "./sign-in.component.spec";
import {Observable} from "rxjs/Observable";

describe( 'ForgotPasswordComponent Test', () => {
    let underTest: ForgotPasswordComponent;
    const mockAuthService = new MockAuthService();
    let mockRouter = new MockRouter();
    const mockLocalStorageService = new MockLocalStorageService();
    beforeEach( () => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };
        TestBed.configureTestingModule( {
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: Router, useValue: mockRouter },
                { provide: LocalStorageService, useValue: mockLocalStorageService }
            ]
        } );
    });

    beforeEach( inject( [AuthService, Router, LocalStorageService],
        ( authService: AuthService, router: Router, mockLocalStorageService: LocalStorageService ) => {
            underTest = new ForgotPasswordComponent( authService, router, mockLocalStorageService );
        } ) );

    it( 'Method ngOnInit SHOULD call correct methods WHEN called', () => {
        // given
        spyOn( underTest, 'setCurrentCountry' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.setCurrentCountry ).toHaveBeenCalled();
    });

    it( 'Method onCountryChanged SHOULD set selectedCountry WHEN called', () => {
        // given
        const selectedCountry = new Item();
        selectedCountry.value = "ID";
        spyOn( underTest, 'setCurrentCountry' ).and.stub();

        // when
        underTest.onCountryChanged( selectedCountry );

        // then
        expect( underTest.selectedCountry ).toEqual( selectedCountry );
        expect( underTest.setCurrentCountry ).toHaveBeenCalledWith( selectedCountry.value );
    } );

    it( 'Method setCurrentCountry SHOULD set selectedCountry WHEN called with countryCode', () => {
        // given
        const countryCode = "ID";
        underTest.selectedCountry = new Item();
        underTest.selectedCountry.value = countryCode;
        spyOn( mockLocalStorageService, 'setItem' ).and.stub();

        // when
        underTest.setCurrentCountry( countryCode );

        // then
        expect( underTest.selectedCountry.value ).toEqual( countryCode );
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( localStorageName.selectedCountry, countryCode );
    } );

    it( 'Method sendEmail SHOULD set isIncorrectEmail WHEN API call is failed', () => {
        // given
        const countryCode = "ID";
        underTest.selectedCountry = new Item();
        underTest.selectedCountry.value = countryCode;
        spyOn( mockAuthService, 'sendRecoveryCodeByEmail' ).and.returnValue( Observable.throwError( '' ) );

        // when
        underTest.sendEmail();

        // then
        expect( underTest.isIncorrectEmail ).toBe( true );
        expect( mockAuthService.sendRecoveryCodeByEmail ).toHaveBeenCalledWith( underTest.email, underTest.selectedCountry.value );
    } );

    it( 'Method sendEmail SHOULD navigate WHEN API call is success', () => {
        // given
        const countryCode = "ID";
        underTest.selectedCountry = new Item();
        underTest.selectedCountry.value = countryCode;
        spyOn( mockAuthService, 'sendRecoveryCodeByEmail' ).and.returnValue( Observable.of( '' ) );

        // when
        underTest.sendEmail();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/sign-in/reset-password'] );
        expect( mockAuthService.sendRecoveryCodeByEmail ).toHaveBeenCalledWith( underTest.email, underTest.selectedCountry.value );
    } );

    it( 'Method setCurrentCountry SHOULD set selectedCountry WHEN called without countryCode', () => {
        // given
        const countryCode = "ID";
        underTest.selectedCountry = new Item();
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( countryCode );

        // when
        underTest.setCurrentCountry( );

        // then
        expect( underTest.selectedCountry.value ).toEqual( countryCode );
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( localStorageName.selectedCountry );
    } );

    it( 'Method setCurrentCountry SHOULD set selectedCountry WHEN called without countryCode and localStorageCountryCode is null', () => {
        // given
        const countryCode = "MY";
        underTest.selectedCountry = new Item();
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( null );

        // when
        underTest.setCurrentCountry( );

        // then
        expect( underTest.selectedCountry.value ).toEqual( countryCode );
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( localStorageName.selectedCountry );
    } );
} );
