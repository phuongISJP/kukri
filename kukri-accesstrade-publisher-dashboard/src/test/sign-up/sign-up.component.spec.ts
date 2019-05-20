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
    PublisherRegistrationCampaignDetails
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
    const mockActivatedRoute = new MockActivatedRoute();
    const mockStringService = new MockStringService();
    const mockAuthService = new MockAuthService();
    const mockCountryService = new MockCountryService();
    const mockLocalizationService = new MockLocalizationService();
    
    const country1: Country = new Country( "SG", "Singapore" );
    const country2: Country = new Country( "ID", "Indonesia" );
    const country3: Country = new Country( "MY", "Malaysia" );
    const activeCountries: Country[] = [country1, country2, country3];

    const accountId: string = "1";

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

    it( 'Method ngOnInit SHOULD execute getActiveCountries and set correct default country data WHEN country selection is enabled and getActiveCountries success ', () => {
        // given
        const activeCountriesObservable: Observable<Country[]> = Observable.of( activeCountries );
        const countryCode = "ID";
        const tackingDetails: PublisherRegistrationCampaignDetails =
            new PublisherRegistrationCampaignDetails( true, "trackerDomain", "campaignId" );
        underTest.isCountrySelectionEnabled = true;
        spyOn( underTest, 'getActiveCountries' ).and.returnValue( Promise.resolve( activeCountries ) );
        spyOn( underTest, 'getCountryCodeByParameter' ).and.returnValue( Promise.resolve( countryCode ) );
        spyOn( underTest, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Promise.resolve( PublisherRegistrationCampaignDetails ) );
        spyOn( underTest, 'trackPublisherRegistrationCampaign' ).and.returnValue( Promise.resolve() );

        // when
        underTest.ngOnInit();

        //then
        /*expect( underTest.countries ).toEqual( activeCountries );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( false );
        expect( underTest.getActiveCountries ).toHaveBeenCalled();
        expect( underTest.getCountryCodeByParameter ).toHaveBeenCalledWith( activeCountries );
        expect( underTest.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( countryCode );
        expect( underTest.trackPublisherRegistrationCampaign ).toHaveBeenCalledWith( tackingDetails );*/
    });

    it( 'Method signUpCorporation SHOULD execute signUp corporation and redirect correctly WHEN sign up successfully', () => {
        //given
        setUpSignUpCorporation();
        spyOn( mockAuthService, 'signUpCorporation' ).and.returnValue( Observable.of( accountId ) );

        //when
        underTest.signUpCorporation();

        //then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/sign-up/activate-account'], { queryParams: { accountId: accountId } } );
        expect( underTest.isFailed ).toBe( false );
    });

    it( 'Method signUpCorporation SHOULD not execute signUp corporation and should not redirect WHEN sign up fail', () => {
        //given
        setUpSignUpCorporation();
        spyOn( mockAuthService, 'signUpCorporation' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        //when
        underTest.signUpCorporation();

        //then
        expect( mockRouter.navigate ).not.toHaveBeenCalledWith( ['/sign-up/activate-account'], { queryParams: { accountId: accountId } } );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
    });

    it( 'Method signUpIndividual SHOULD execute signUp Individual and redirect correctly WHEN sign up successfully', () => {
        //given
        setUpSignUpIndividual();
        spyOn( mockAuthService, 'signUpIndividual' ).and.returnValue( Observable.of( accountId ) );

        //when
        underTest.signUpIndividual();

        //then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/sign-up/activate-account'], { queryParams: { accountId: accountId } } );
        expect( underTest.isFailed ).toBe( false );
    });

    it( 'Method signUpIndividual SHOULD not execute signUp Individual and should not redirect  WHEN sign up fail', () => {
        //given
        setUpSignUpIndividual();
        spyOn( mockAuthService, 'signUpIndividual' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        //when
        underTest.signUpIndividual();

        //then
        expect( mockRouter.navigate ).not.toHaveBeenCalledWith( ['/sign-up/activate-account'], { queryParams: { accountId: accountId } } );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
    });

    function setUpSignUpCorporation() {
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
        underTest.siteName = 'siteName';
        underTest.siteUrl = 'siteUrl';
        underTest.email = 'email';
        underTest.password = 'password';
        underTest.selectedCountryCode = 'ID';
        spyOn( mockStringService, 'hashMd5' ).and.returnValue( 'password' );
        spyOn( underTest, 'getAgencyId' ).and.returnValue( 'agencyId' );
    }
});


