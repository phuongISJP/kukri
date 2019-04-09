import { TestBed, inject } from '@angular/core/testing';
import {
    SignUpComponent,
    StringService,
    AuthService,
    CountryService,
    LocalizationService,
    Country,
    SignUpIndividual,
    SignUpCorporation,
} from '../../app';
import { Router, ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs/Observable';

export class MockRouter {
    navigate(): void { }
};

export class MockActivatedRoute {
    queryParams = {
    }
};

class MockStringService {
    hashMd5( password: string ): string {
        return '';
    }
};

class MockAuthService {
    signUpCorporation( account: SignUpCorporation ): Observable<boolean> {
        return null;
    }

    signUpIndividual( account: SignUpIndividual ): Observable<boolean> {
        return null;
    }
};

class MockCountryService {
    getActiveCountries(): Observable<Country[]> {
        return null;
    }
};

class MockLocalizationService {
    getCurrentLanguageName(): string {
        return '';
    }
}

describe( 'SignUpComponent Test', () => {
    let underTest: SignUpComponent;
    let mockRouter = new MockRouter();
    let mockActivatedRoute = new MockActivatedRoute();
    let mockStringService = new MockStringService();
    let mockAuthService = new MockAuthService();
    let mockCountryService = new MockCountryService();
    let mockLocalizationService = new MockLocalizationService();

    beforeEach(() => {

        mockRouter = {
                navigate: jasmine.createSpy( 'navigate' ),
            };

        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: StringService, useValue: mockStringService },
                { provide: AuthService, useValue: mockAuthService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: LocalizationService, useValue: mockLocalizationService }
            ]
        });
    });

    beforeEach( inject( [Router, ActivatedRoute, StringService, AuthService, CountryService,
        LocalizationService],
        ( router: Router, activatedRoute: ActivatedRoute, stringService: StringService,
            authService: AuthService, countryService: CountryService,
            mockLocalizationService: LocalizationService
        ) => {
            underTest = new SignUpComponent( router, activatedRoute, stringService,
                    authService, countryService, mockLocalizationService )
            }) );

    it( 'Method ngOnInit SHOULD execute getActiveCountries and set correct default country data WHEN country selection is enabled and getAtiveCountries success ', () => {
        // given
        let country1: Country = new Country( "MY", "Malaysia" );
        let country2: Country = new Country( "ID", "Indonesia" );
        let activeCountries: Country[] = [country1, country2];
        let activeCountriesObservable: Observable<Country[]> = Observable.of( activeCountries );
        underTest.isCountrySelectionEnabled = true;
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( activeCountriesObservable );
        spyOn( underTest, 'setDefaultCountryCodeByParameter' ).and.stub();

        // when
        underTest.ngOnInit();

        //then
        expect( underTest.countries ).toEqual( activeCountries );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( false );
        expect( underTest.setDefaultCountryCodeByParameter ).toHaveBeenCalled();
        expect( mockCountryService.getActiveCountries ).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD set correct variables WHEN country selection is enabled and getActiveCountries failed ', () => {
        //given
        underTest.isCountrySelectionEnabled = true;
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'setDefaultCountryCodeByParameter' ).and.stub();

        //when
        underTest.ngOnInit();

        //then
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
        expect( mockCountryService.getActiveCountries ).toHaveBeenCalled();
        expect( underTest.setDefaultCountryCodeByParameter ).not.toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD not execute getActiveCountries WHEN　country selection is not enabled', () => {
        //given
        underTest.isCountrySelectionEnabled = false;
        spyOn( mockCountryService, 'getActiveCountries' ).and.stub();

        //when
        underTest.ngOnInit();

        //then
        expect( mockCountryService.getActiveCountries ).not.toHaveBeenCalled();
    });

    it( 'Method signUpCorporation SHOULD execute signUp corporation and redirect correctly WHEN sign up successfully', () => {
        //given
        setUpSignUpCorporation();
        spyOn( mockAuthService, 'signUpCorporation' ).and.returnValue( Observable.of( true ) );

        //when
        underTest.signUpCorporation();

        //then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/sign-up/activate-account'] );
        expect( underTest.isFailed ).toBe( false );
    });

    it( 'Method signUpCorporation SHOULD not execute signUp corporation and should not redirect WHEN sign up fail', () => {
        //given
        setUpSignUpCorporation();
        spyOn( mockAuthService, 'signUpCorporation' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        //when
        underTest.signUpCorporation();

        //then
        expect( mockRouter.navigate ).not.toHaveBeenCalledWith( ['/sign-up/activate-account'] );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
    });

    it( 'Method signUpIndividual SHOULD execute signUp Individual and redirect correctly WHEN sign up successfully', () => {
        //given
        setUpSignUpIndividual();
        spyOn( mockAuthService, 'signUpIndividual' ).and.returnValue( Observable.of( true ) );

        //when
        underTest.signUpIndividual();

        //then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/sign-up/activate-account'] );
        expect( underTest.isFailed ).toBe( false );
    });

    it( 'Method signUpIndividual SHOULD not execute signUp Individual and should not redirect  WHEN sign up fail', () => {
        //given
        setUpSignUpIndividual();
        spyOn( mockAuthService, 'signUpIndividual' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        //when
        underTest.signUpIndividual();

        //then
        expect( mockRouter.navigate ).not.toHaveBeenCalledWith( ['/sign-up/activate-account'] );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
    });

    it( 'Method setDefaultCountryCodeByParameter SHOULD set parameter country code  in signup page radio button WHEN country parameter included in url and in active countries', () => {
        //given
        let countryCodeParameter = 'SG';
        let country1: Country = new Country( "SG", "Singapore" );
        let country2: Country = new Country( "ID", "Indonesia" );

        let activeCountries: Country[] = [country1, country2];
        underTest.countries = activeCountries;
        mockActivatedRoute.queryParams = Observable.of( { country: countryCodeParameter });

        //when
        underTest.setDefaultCountryCodeByParameter();

        //then
        expect( underTest.selectedCountryCode ).toEqual( countryCodeParameter );
    });
    
    it( 'Method setDefaultCountryCodeByParameter SHOULD set specified default value in signup page radio button when country parameter is included in url but not in active countries', () => {
        //given
        let countryCodeParameter = 'UK';
        let country1: Country = new Country( "SG", "Singapore" );
        let country2: Country = new Country( "ID", "Indonesia" );
        let country3: Country = new Country( "MY", "Malaysia" );

        let activeCountries: Country[] = [country1, country2, country3];
        underTest.countries = activeCountries;
        mockActivatedRoute.queryParams = Observable.of( { country: countryCodeParameter });
        underTest.countryCodeByLocale = "MY"; 

        //when
        underTest.setDefaultCountryCodeByParameter();

        //then
        expect( underTest.selectedCountryCode ).toEqual( underTest.countryCodeByLocale );
    });
    
    it( 'Method setDefaultCountryCodeByParameter SHOULD set specified default value in signup page radio button when country parameter is not included in url', () => {
        //given
        underTest.countryCodeByLocale = "MY"; 

        //when
        underTest.setDefaultCountryCodeByParameter();

        //then
        expect( underTest.selectedCountryCode ).toEqual( underTest.countryCodeByLocale );
    });

    function setUpSignUpCorporation() {

        let account: SignUpCorporation = new SignUpCorporation();
        underTest.corporateName = 'corporateName';
        underTest.lastName = 'lastName';
        underTest.firstName = 'firstName';
        underTest.siteName = 'siteName';
        underTest.siteUrl = 'siteUrl';
        underTest.email = 'email';
        underTest.password = 'password';
        underTest.selectedCountryCode = 'ID';
        spyOn( mockStringService, 'hashMd5' ).and.returnValue( 'password' );
        spyOn( underTest, 'getAgencyId' ).and.returnValue( 'agencyId' );
    }

    function setUpSignUpIndividual() {

        let account: SignUpIndividual = new SignUpIndividual();
        underTest.siteName = 'siteName';
        underTest.siteUrl = 'siteUrl';
        underTest.email = 'email';
        underTest.password = 'password';
        underTest.selectedCountryCode = 'ID';
        spyOn( mockStringService, 'hashMd5' ).and.returnValue( 'password' );
        spyOn( underTest, 'getAgencyId' ).and.returnValue( 'agencyId' );
    }
});


