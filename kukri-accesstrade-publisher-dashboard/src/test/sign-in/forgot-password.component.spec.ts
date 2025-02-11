import {
    ForgotPasswordComponent
} from "../../app/sign-in/forgot-password/forgot-password.component";
import { inject, TestBed } from "@angular/core/testing";
import {
    AuthService,
    EmailCountryCode,
    Item,
    ItemGroup,
    LocalStorageService
} from "../../app";
import { Router } from "@angular/router";
import {
    MockAuthService,
    MockLocalStorageService,
    MockRouter
} from "./sign-in.component.spec";
import { of, throwError } from "rxjs";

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

    it("Method onCountryChanged SHOULD set selected country WHEN called", () => {
        //given
        const selectedCountry = new ItemGroup('Malaysia', 'MY');
        spyOn(underTest, 'setCurrentCountry').and.stub();

        //when
        underTest.onCountryChanged(selectedCountry);

        //then
        expect(underTest.setCurrentCountry).toHaveBeenCalledWith('Malaysia');
        expect(underTest.selectedCountry).toEqual(selectedCountry);
    });

    it("Method setCurrentCountry SHOULD set selected country in local storage WHEN countryName is provided", () => {
        //given
        const countryName = 'Malaysia';
        spyOn(mockLocalStorageService, 'setItem').and.stub();

        //when
        underTest.setCurrentCountry(countryName);

        //then
        expect(mockLocalStorageService.setItem).toHaveBeenCalledWith('selectedCountry', countryName);
    });

    it("Method setCurrentCountry SHOULD set selected country based on local storage WHEN countryName is not provided", () => {
        //given
        const countryCode = 'MY';
        const countryName = 'Malaysia';
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue('Malaysia');

        //when
        underTest.setCurrentCountry();

        //then
        expect(mockLocalStorageService.getStringItem).toHaveBeenCalledWith('selectedCountry');
        expect(underTest.selectedCountry).toEqual(new ItemGroup(countryName, countryCode));
    });

    it("Method setCurrentCountry SHOULD set default country WHEN no local storage value and countryName is not provided", () => {
        //given
        const defaultCountryCode = 'ID';
        underTest.selectedCountry = new ItemGroup();
        underTest.selectedCountry.value = defaultCountryCode;
        underTest.selectedCountry.name = 'Indonesia';
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(undefined);

        //when
        underTest.setCurrentCountry();

        //then
        expect(mockLocalStorageService.getStringItem).toHaveBeenCalledWith('selectedCountry');
    });

    it( 'Method sendEmail SHOULD set isIncorrectEmail WHEN API call is failed', () => {
        // given
        const countryCode = "ID";
        underTest.selectedCountry = new Item();
        underTest.selectedCountry.value = countryCode;
        underTest.emailCountryCode = new EmailCountryCode( underTest.email, underTest.selectedCountry.value );
        spyOn( mockAuthService, 'sendRecoveryCodeBy' ).and.returnValue( throwError( () => '' ) );

        // when
        underTest.sendEmail();

        // then
        expect( underTest.isIncorrectEmail ).toBe( true );
        expect( mockAuthService.sendRecoveryCodeBy ).toHaveBeenCalledWith( underTest.emailCountryCode );
    } );

    it( 'Method sendEmail SHOULD navigate WHEN API call is success', () => {
        // given
        const countryCode = "ID";
        underTest.selectedCountry = new Item();
        underTest.selectedCountry.value = countryCode;
        underTest.emailCountryCode = new EmailCountryCode( underTest.email, underTest.selectedCountry.value );
        spyOn( mockAuthService, 'sendRecoveryCodeBy' ).and.returnValue( of( '' ) );

        // when
        underTest.sendEmail();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/sign-in/reset-password'] );
        expect( mockAuthService.sendRecoveryCodeBy ).toHaveBeenCalledWith( underTest.emailCountryCode );
    } );
} );
