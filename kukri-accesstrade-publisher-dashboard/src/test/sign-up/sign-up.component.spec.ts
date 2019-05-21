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
    
    getPublisherRegistrationCampaignDetails( countryCode: string ): Observable<PublisherRegistrationCampaignDetails> {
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
        underTest.isCountrySelectionEnabled = true;
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( activeCountriesObservable );
        spyOn( underTest, 'setCountryCodeByParameter' ).and.stub();

        // when
        underTest.ngOnInit();

        //then
        expect( underTest.countries ).toEqual( activeCountries );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( false );
        expect( underTest.setCountryCodeByParameter ).toHaveBeenCalled();
        expect( mockCountryService.getActiveCountries ).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD set correct variables WHEN country selection is enabled and getActiveCountries failed ', () => {
        //given
        const defaultCountry: string = 'defaultCountry';
        underTest.countryCodeByLocale = defaultCountry;
        underTest.isCountrySelectionEnabled = true;
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'setCountryCodeByParameter' ).and.stub();

        //when
        underTest.ngOnInit();

        //then
        expect( underTest.selectedCountryCode ).toEqual( defaultCountry );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
        expect( mockCountryService.getActiveCountries ).toHaveBeenCalled();
        expect( underTest.setCountryCodeByParameter ).not.toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD not execute getActiveCountries and set correct default selected country and track publisher registartion campaign WHEN country selection is not enabled', () => {
        //given
        const defaultCountry: string = 'defaultCountry';
        underTest.countryCodeByLocale = defaultCountry;
        underTest.isCountrySelectionEnabled = false;
        spyOn( mockCountryService, 'getActiveCountries' ).and.stub();
        spyOn( underTest, 'trackPublisherRegistrationCampaign' ).and.stub();

        //when
        underTest.ngOnInit();

        //then
        expect( underTest.selectedCountryCode ).toEqual( defaultCountry );
        expect( mockCountryService.getActiveCountries ).not.toHaveBeenCalled();
        expect( underTest.trackPublisherRegistrationCampaign ).toHaveBeenCalled();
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

    it( 'Method setCountryCodeByParameter SHOULD set parameter country code  in signup page radio button and track publisher registration campaign WHEN country parameter included in url and in active countries', () => {
        //given
        const countryCodeParameter = 'SG';
        underTest.countries = activeCountries;
        mockActivatedRoute.queryParams = Observable.of( { country: countryCodeParameter });
        spyOn( underTest, 'trackPublisherRegistrationCampaign' ).and.stub();

        //when
        underTest.setCountryCodeByParameter();

        //then
        expect( underTest.selectedCountryCode ).toEqual( countryCodeParameter );
        expect( underTest.trackPublisherRegistrationCampaign ).toHaveBeenCalled();
    } );

    it( 'Method setCountryCodeByParameter SHOULD set default selected country and track publisher registration campaign WHEN country parameter is included in url but not in active countries', () => {
        //given
        const defaultCountry: string = 'defaultCountry';
        underTest.countryCodeByLocale = defaultCountry;
        const countryCodeParameter = 'UK';
        underTest.countries = activeCountries;
        mockActivatedRoute.queryParams = Observable.of( { country: countryCodeParameter } );
        spyOn( underTest, 'trackPublisherRegistrationCampaign' ).and.stub();

        //when
        underTest.setCountryCodeByParameter();

        //then
        expect( underTest.selectedCountryCode ).toEqual( defaultCountry );
        expect( underTest.trackPublisherRegistrationCampaign ).toHaveBeenCalled();
    } );

    it( 'Method setCountryCodeByParameter SHOULD set default selected country and track publisher registration campaign WHEN country parameter is not included in url', () => {
        //given
        const defaultCountry: string = 'defaultCountry';
        underTest.countryCodeByLocale = defaultCountry;
        mockActivatedRoute.queryParams = Observable.of( {} );
        spyOn( underTest, 'trackPublisherRegistrationCampaign' ).and.stub();

        //when
        underTest.setCountryCodeByParameter();

        //then
        expect( underTest.selectedCountryCode ).toEqual( defaultCountry );
        expect( underTest.trackPublisherRegistrationCampaign ).toHaveBeenCalled();
    } );

    it ( 'Method trackPublisherRegistrationCampaign SHOULD get tracking details and track publisher registration campaign WHEN tracking details is available and tracking is enabled and tracker domain is present' , () => {
        // given
        underTest.selectedCountryCode = 'SG';
        const isPublisherRegistrationCampaignEnabled: boolean = true;
        const trackerDomain: string = 'trackerDomain';
        const publisherRegistrationCampaignId: string = "publisherRegistrationCampaignId";
        const trackingDetails: PublisherRegistrationCampaignDetails =
            new PublisherRegistrationCampaignDetails(isPublisherRegistrationCampaignEnabled,
                    trackerDomain, publisherRegistrationCampaignId);
        const url = 'http:sample.url';
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createTrackingUrl' ).and.returnValue( url );
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign();

        // then
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( underTest.selectedCountryCode );
        expect( underTest.createTrackingUrl ).toHaveBeenCalledWith( trackerDomain );
        expect( underTest.insertScript ).toHaveBeenCalledWith( url );
    } );

    it ( 'Method trackPublisherRegistrationCampaign SHOULD get tracking details and not track publisher registration campaign WHEN tracking details is available and tracking is enabled and tracker domain is not present' , () => {
        // given
        underTest.selectedCountryCode = 'SG';
        const isPublisherRegistrationCampaignEnabled: boolean = false;
        const trackerDomain: string = '';
        const publisherRegistrationCampaignId: string = "publisherRegistrationCampaignId";
        const trackingDetails: PublisherRegistrationCampaignDetails =
            new PublisherRegistrationCampaignDetails(isPublisherRegistrationCampaignEnabled,
                    trackerDomain, publisherRegistrationCampaignId);
        const url = 'http:sample.url';
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createTrackingUrl' ).and.returnValue( url );
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign();

        // then
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( underTest.selectedCountryCode );
        expect( underTest.createTrackingUrl ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    } );

    it ( 'Method trackPublisherRegistrationCampaign SHOULD get tracking details and not track publisher registration campaign WHEN tracking details is available and tracking is disabled' , () => {
        // given
        underTest.selectedCountryCode = 'SG';
        const isPublisherRegistrationCampaignEnabled: boolean = false;
        const trackerDomain: string = 'trackerDomain';
        const publisherRegistrationCampaignId: string = "publisherRegistrationCampaignId";
        const trackingDetails: PublisherRegistrationCampaignDetails =
            new PublisherRegistrationCampaignDetails(isPublisherRegistrationCampaignEnabled,
                    trackerDomain, publisherRegistrationCampaignId);
        const url = 'http:sample.url';
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createTrackingUrl' ).and.returnValue( url );
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign();

        // then
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( underTest.selectedCountryCode );
        expect( underTest.createTrackingUrl ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    } );

    it ( 'Method trackPublisherRegistrationCampaign SHOULD get tracking details and not track publisher registration campaign WHEN tracking details is not available' , () => {
        // given
        underTest.selectedCountryCode = 'SG';
        const url = 'http:sample.url';
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'createTrackingUrl' ).and.returnValue( url );
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign();

        // then
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( underTest.selectedCountryCode );
        expect( underTest.createTrackingUrl ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    } );

    it ( 'Method createTrackingUrl SHOULD create correct url when called', () => {
        // given
        underTest.trackingProtocol = 'http';
        const trackerDomain: string = 'trackerDomain';
        const dateTime: number = 1558431082157;
        const expected: string = 'http://click.trackerDomain/js/nct/lp.js?cb=1558431082157';
        spyOn( underTest, 'getDateTime' ).and.returnValue( dateTime );

        // when
        let actual = underTest.createTrackingUrl(trackerDomain);

        // then
        expect( expected ).toEqual( actual );
        expect( underTest.getDateTime ).toHaveBeenCalled();
    } );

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


