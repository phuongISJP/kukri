import {inject, TestBed} from '@angular/core/testing';
import {
    AuthService,
    Email, EmailCountryCode,
    Item,
    ItemGroup,
    LocalStorageService,
    PublisherAccountService,
    ResendActivationLinkComponent
} from '../../../app';
import {Observable} from 'rxjs';
import {Response, ResponseOptions,} from '@angular/http'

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

class MockLocalStorageService {
    getStringItem( key: string ): string {
        return null;
    }
    setItem( key: string, value: string ): void {

    }
}

describe( 'ResendActivationLinkComponent Test', () => {
    let underTest: ResendActivationLinkComponent;
    const mockAuthService = new MockAuthService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockLocalStorageService = new MockLocalStorageService( );

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
            ]
        } );
    } );

    beforeEach(inject([AuthService, PublisherAccountService, LocalStorageService],
        (authService: AuthService,
         publisherAccountService: PublisherAccountService,
         localStorageService: LocalStorageService,
        ) => {
            underTest = new ResendActivationLinkComponent( authService, publisherAccountService, localStorageService );
        } ) );

    it( 'Method ngOnInit SHOULD set correct email WHEN user is singed-in and API call is successful', () => {
        // given
        const email = 'email';
        spyOn( mockAuthService, 'isSignedIn' ).and.returnValue( true );
        spyOn( mockPublisherAccountService, 'getEmail' ).and.returnValue( Observable.of( email ) );
        spyOn( underTest, 'setCurrentCountry' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.email.email ).toEqual( email );
        expect( mockAuthService.isSignedIn ).toHaveBeenCalled( );
        expect( mockPublisherAccountService.getEmail ).toHaveBeenCalled();
        expect( underTest.setCurrentCountry ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD not set email WHEN user is signed-in and error in API call', () => {
        // given
        const countryCode = "ID";
        underTest.selectedCountry = new Item()
        underTest.selectedCountry.value = countryCode;
        spyOn( mockAuthService, 'isSignedIn' ).and.returnValue( true );
        spyOn( mockPublisherAccountService, 'getEmail' ).and.returnValue( Observable.throwError( '' ) );
        spyOn( underTest, 'setCurrentCountry' ).and.stub();
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(countryCode);

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.email.email ).toBeUndefined();
        expect( mockAuthService.isSignedIn ).toHaveBeenCalled( );
        expect( mockPublisherAccountService.getEmail ).toHaveBeenCalled();
        expect( underTest.setCurrentCountry ).toHaveBeenCalled();
        expect( underTest.selectedCountry.value ).toEqual( countryCode );
    } );

    it( 'Method ngOnInit SHOULD not call getEmail WHEN user is not signed-in', () => {
        // given
        const countryCode = "ID";
        underTest.selectedCountry = new Item()
        spyOn( mockAuthService, 'isSignedIn' ).and.returnValue( false );
        spyOn( mockPublisherAccountService, 'getEmail' ).and.stub();
        spyOn( underTest, 'setCurrentCountry' ).and.stub();
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(countryCode);

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.email.email ).toBeUndefined();
        expect( mockAuthService.isSignedIn ).toHaveBeenCalled( );
        expect( mockPublisherAccountService.getEmail ).not.toHaveBeenCalled();
        expect( underTest.setCurrentCountry ).toHaveBeenCalled();
    } );
 
    it( 'Method resendActivationLinkEmail SHOULD send activation link email WHEN API call is successful', () => {
        // given
        const email = new Email();
        email.email = "email";
        const countryCode = "ID";
        underTest.email = email;
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        underTest.selectedCountry = new Item();
        underTest.selectedCountry.value = countryCode;
        const emailCountryCode = new EmailCountryCode( email.email, underTest.selectedCountry.value.toString() );
        spyOn( mockAuthService, 'resendActivationLinkByEmail' ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isShowingSuccessMessage ).toBeTruthy();
        expect( underTest.isIncorrectEmail ).toBeFalsy();
        expect( mockAuthService.resendActivationLinkByEmail ).toHaveBeenCalledWith( emailCountryCode );
        expect( underTest.isBadRequest ).toBeFalsy();
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message WHEN api call is not successful with error code 404', () => {
        // given
        const email = new Email();
        email.email = "email";
        const countryCode = "ID";
        underTest.email = email;
        underTest.selectedCountry = new Item();
        underTest.selectedCountry.value = countryCode;
        const emailCountryCode = new EmailCountryCode( email.email, underTest.selectedCountry.value.toString() );
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 404;
        spyOn( mockAuthService, 'resendActivationLinkByEmail' ).and.returnValue( Observable.throw( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isShowingSuccessMessage ).toBeFalsy();
        expect( underTest.isIncorrectEmail ).toBeTruthy();
        expect( mockAuthService.resendActivationLinkByEmail ).toHaveBeenCalledWith( emailCountryCode );
        expect( underTest.isBadRequest ).toBe( false)
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message when api call is not successful with error code 500', () => {
        // given
        const email = new Email();
        const countryCode = "ID";
        underTest.selectedCountry = new Item();
        underTest.selectedCountry.value = countryCode;
        email.email = "email";
        underTest.email = email;
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 500;
        const emailCountryCode = new EmailCountryCode( email.email, underTest.selectedCountry.value.toString() );
        spyOn( mockAuthService, 'resendActivationLinkByEmail' ).and.returnValue( Observable.throw( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowingSuccessMessage ).toBe( false );
        expect( underTest.isIncorrectEmail ).toBe( false );
        expect( mockAuthService.resendActivationLinkByEmail ).toHaveBeenCalledWith( emailCountryCode );
        expect( underTest.isBadRequest ).toBe( true );
    } );

    it("Method onCountryChanged SHOULD set selected country WHEN called", () => {
        // given
        const selectedCountry = new ItemGroup('Malaysia', 'MY');
        spyOn(underTest, 'setCurrentCountry').and.stub();

        // when
        underTest.onCountryChanged(selectedCountry);

        // then
        expect(underTest.setCurrentCountry).toHaveBeenCalledWith(selectedCountry.value);
        expect(underTest.selectedCountry).toEqual(selectedCountry);
    });

    it("Method setCurrentCountry SHOULD set selected country in local storage WHEN countryCode is provided", () => {
        // given
        const countryCode = 'MY';
        spyOn(mockLocalStorageService, 'setItem').and.stub();

        // when
        underTest.setCurrentCountry(countryCode);

        // then
        expect(mockLocalStorageService.setItem).toHaveBeenCalledWith('selectedCountry', countryCode);
    });

    it("Method setCurrentCountry SHOULD set selected country based on local storage WHEN countryCode is not provided", () => {
        // given
        const countryCode = 'MY';
        const countryName = 'Malaysia';
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(countryCode);

        // when
        underTest.setCurrentCountry();

        // then
        expect(mockLocalStorageService.getStringItem).toHaveBeenCalledWith('selectedCountry');
        expect(underTest.selectedCountry).toEqual(new ItemGroup(countryName, countryCode));
    });

    it("Method setCurrentCountry SHOULD set default country WHEN no local storage value and countryCode is not provided", () => {
        // given
        const defaultCountryCode = 'ID';
        underTest.selectedCountry = new ItemGroup();
        underTest.selectedCountry.value = defaultCountryCode;
        underTest.selectedCountry.name = 'Indonesia';
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(undefined);

        // when
        underTest.setCurrentCountry();

        // then
        expect(mockLocalStorageService.getStringItem).toHaveBeenCalledWith('selectedCountry');
    });

} );
