import { TestBed, inject } from '@angular/core/testing';
import {
    SignUpComponent,
    StringService,
    AuthService,
    CampaignService,
    CountryService,
    Country,
    SignUpIndividual,
    SignUpCorporation,
    TrackingDetails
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

class MockCampaignService {
    getEnabledLandingPageTrackingDetails( countryCode: string, trackingName: string ): Observable<TrackingDetails> {
        return null;
    }
}

describe( 'SignUpComponent Test', () => {
    let underTest: SignUpComponent;
    let mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockStringService = new MockStringService();
    const mockAuthService = new MockAuthService();
    const mockCountryService = new MockCountryService();
    const mockCampaignService = new MockCampaignService();

    const country1: Country = new Country( "SG", "Singapore" );
    const country2: Country = new Country( "ID", "Indonesia" );
    const country3: Country = new Country( "MY", "Malaysia" );
    const activeCountries: Country[] = [country1, country2, country3];

    const accountId: string = "123456";
    const trackingName: string = 'PUBLISHER_REGISTRATION';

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
                { provide: CountryService, useValue: mockCountryService },,
                { provide: CampaignService, useValue: mockCampaignService }
            ]
        });
    });

    beforeEach( inject( [Router, ActivatedRoute, StringService, AuthService, CountryService, CampaignService],
        ( router: Router, activatedRoute: ActivatedRoute, stringService: StringService,
            authService: AuthService, countryService: CountryService, campaignService: CampaignService
        ) => {
            underTest = new SignUpComponent( router, activatedRoute, stringService,
                    authService, countryService, campaignService );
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
        spyOn( underTest, 'trackPublisherRegistrationCampaignLandingPage' ).and.stub();

        //when
        underTest.ngOnInit();

        //then
        expect( underTest.selectedCountryCode ).toEqual( defaultCountry );
        expect( mockCountryService.getActiveCountries ).not.toHaveBeenCalled();
        expect( underTest.trackPublisherRegistrationCampaignLandingPage ).toHaveBeenCalled();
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

    it( 'Method setCountryCodeByParameter SHOULD set parameter country code  in signup page radio button and track publisher registration campaign WHEN country parameter included in url and in active countries', () => {
        //given
        const countryCodeParameter = 'SG';
        underTest.countries = activeCountries;
        mockActivatedRoute.queryParams = Observable.of( { country: countryCodeParameter });
        spyOn( underTest, 'trackPublisherRegistrationCampaignLandingPage' ).and.stub();

        //when
        underTest.setCountryCodeByParameter();

        //then
        expect( underTest.selectedCountryCode ).toEqual( countryCodeParameter );
        expect( underTest.trackPublisherRegistrationCampaignLandingPage ).toHaveBeenCalled();
        expect( underTest.isCountryParameterCorrect ).toBeTruthy();
    } );

    it( 'Method setCountryCodeByParameter SHOULD set default selected country and track publisher registration campaign WHEN country parameter is included in url but not in active countries', () => {
        //given
        const defaultCountry: string = 'defaultCountry';
        underTest.countryCodeByLocale = defaultCountry;
        const countryCodeParameter = 'UK';
        underTest.countries = activeCountries;
        mockActivatedRoute.queryParams = Observable.of( { country: countryCodeParameter } );
        spyOn( underTest, 'trackPublisherRegistrationCampaignLandingPage' ).and.stub();

        //when
        underTest.setCountryCodeByParameter();

        //then
        expect( underTest.selectedCountryCode ).toEqual( defaultCountry );
        expect( underTest.trackPublisherRegistrationCampaignLandingPage ).toHaveBeenCalled();
        expect( underTest.isCountryParameterCorrect ).toBeFalsy();
    } );

   it( 'Method setCountryCodeByParameter SHOULD set default selected country and track publisher registration campaign WHEN country parameter is not included in url', () => {
        //given
        const defaultCountry: string = 'defaultCountry';
        underTest.countryCodeByLocale = defaultCountry;
        mockActivatedRoute.queryParams = Observable.of( {} );
        spyOn( underTest, 'trackPublisherRegistrationCampaignLandingPage' ).and.stub();

        //when
        underTest.setCountryCodeByParameter();

        //then
        expect( underTest.selectedCountryCode ).toEqual( defaultCountry );
        expect( underTest.trackPublisherRegistrationCampaignLandingPage ).toHaveBeenCalled();
        expect( underTest.isCountryParameterCorrect ).toBeFalsy();
    } );

   it ( 'Method trackPublisherRegistrationCampaignLandingPage SHOULD get enabled tracking details and track publisher registration campaign WHEN tracking enabled details is available' , () => {
        // given
        underTest.selectedCountryCode = 'SG';
        const trackingCampaignId: string = 'trackingCampaignId';
        const url: string = 'http://url';
        const trackingDetails: TrackingDetails = new TrackingDetails( trackingCampaignId, url );
        spyOn( mockCampaignService, 'getEnabledLandingPageTrackingDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaignLandingPage();

        // then
        expect( mockCampaignService.getEnabledLandingPageTrackingDetails ).toHaveBeenCalledWith( underTest.selectedCountryCode, trackingName );
        expect( underTest.insertScript ).toHaveBeenCalledWith( url );
    } );

    it ( 'Method trackPublisherRegistrationCampaignLandingPage SHOULD get enabled tracking details and not track publisher registration campaign WHEN enabled tracking details is not available' , () => {
        // given
        underTest.selectedCountryCode = 'SG';
        spyOn( mockCampaignService, 'getEnabledLandingPageTrackingDetails' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaignLandingPage();

        // then
        expect( mockCampaignService.getEnabledLandingPageTrackingDetails ).toHaveBeenCalledWith( underTest.selectedCountryCode, trackingName );
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    } );

    it( 'Method setProtocolSiteUrl SHOULD change protocol site url arcordingly WHEN called', () => {
        //given
        const defaultProtocol: string = 'https://';
        underTest.protocolSiteUrl = defaultProtocol;
        const selectedProtocol = 'http://';

        //when
        underTest.setProtocolSiteUrl( selectedProtocol );

        //then
        expect( underTest.protocolSiteUrl ).toEqual( selectedProtocol );
    });

    it( 'Method setProtocolSiteUrl SHOULD not change protocolSiteUrl arcordingly WHEN selected protocol equal to protocolSiteUrl', () => {
        //given
        const defaultProtocol: string = 'https://';
        underTest.protocolSiteUrl = defaultProtocol;
        const selectedProtocol = 'https://';

        //when
        underTest.setProtocolSiteUrl( selectedProtocol );

        //then
        expect( underTest.protocolSiteUrl ).toEqual( selectedProtocol );
    });
    
    it( 'Method setProtocolSiteUrl SHOULD change fullSiteUrl arcordingly WHEN fullSiteUrl doesnt start with selected protocol', () => {
        //given
        const selectedProtocol: string = 'http://';
        const protocolSiteUrl: string = 'https://';
        const siteUrl: string = 'example.com';
        const fullSiteUrl = protocolSiteUrl + siteUrl;
        underTest.protocolSiteUrl = protocolSiteUrl;
        underTest.siteUrl = siteUrl;
        underTest.fullSiteUrl = fullSiteUrl;
        const expectedFullSiteUrl: string = 'http://example.com';
        
        //when
        underTest.setProtocolSiteUrl( selectedProtocol );

        //then
        expect( underTest.fullSiteUrl ).toEqual( expectedFullSiteUrl );
    });
    
    it( 'Method setProtocolSiteUrl SHOULD not change fullSiteUrl arcordingly WHEN fullSiteUrl start with selected protocol', () => {
        //given
        const selectedProtocol: string = 'http://';
        const protocolSiteUrl: string = 'http://';
        const siteUrl: string = 'example.com';
        const fullSiteUrl = protocolSiteUrl + siteUrl;
        underTest.protocolSiteUrl = protocolSiteUrl;
        underTest.siteUrl = siteUrl;
        underTest.fullSiteUrl = fullSiteUrl;
        const expectedFullSiteUrl: string = 'http://example.com';
        
        //when
        underTest.setProtocolSiteUrl( selectedProtocol );

        //then
        expect( underTest.fullSiteUrl ).toEqual( expectedFullSiteUrl );
    });

    it( 'Method updateSiteUrl SHOULD not change protocolSiteUrl arcordingly WHEN inputed siteUrl contains protocolSiteUrl', () => {
        //given
        const protocolSiteUrl: string = 'https://';
        const inputedSiteUrl = 'https://example.com';
        underTest.siteUrl = inputedSiteUrl;
        const expectedProtocolSiteUrl = protocolSiteUrl;
        //when
        underTest.updateSiteUrl();

        //then
        expect( underTest.protocolSiteUrl ).toEqual( expectedProtocolSiteUrl );
    });

    it( 'Method updateSiteUrl SHOULD  change protocolSiteUrl arcordingly WHEN inputed siteUrl doesnt contain protocolSiteUrl', () => {
        //given
        const protocolSiteUrl: string = 'https://';
        const inputedSiteUrl = 'http://example.com';
        underTest.siteUrl = inputedSiteUrl;
        const expectedProtocolSiteUrl = 'http://';

        //when
        underTest.updateSiteUrl();

        //then
        expect( underTest.protocolSiteUrl ).toEqual( expectedProtocolSiteUrl );
    });

    it( 'Method updateSiteUrl SHOULD  change siteUrl arcordingly WHEN inputed siteUrl contains protocol', () => {
        //given
        const inputedSiteUrl = 'http://example.com';
        const expectedSiteUrl = 'example.com';
        underTest.siteUrl = inputedSiteUrl

        //when
        underTest.updateSiteUrl();

        //then
        expect( underTest.siteUrl ).toEqual( expectedSiteUrl );
    });

    it( 'Method updateSiteUrl SHOULD not change siteUrl arcordingly WHEN inputed siteUrl doesnt contain protocol', () => {
        //given
        const inputedSiteUrl = 'example.com';
        const expectedSiteUrl = inputedSiteUrl;
        underTest.siteUrl = inputedSiteUrl

        //when
        underTest.updateSiteUrl();

        //then
        expect( underTest.siteUrl ).toEqual( expectedSiteUrl );
    });

    it( 'Method updateSiteUrl SHOULD change fullSiteUrl arcordingly WHEN inputed siteUrl change', () => {
        //given
        const inputedSiteUrl = 'example.com';
        const protocolSiteUrl = 'http://';
        const fullSiteUrl = 'http://example.com.vn';
        const expectedFullSiteUrl = protocolSiteUrl + inputedSiteUrl;
        underTest.siteUrl = inputedSiteUrl;
        underTest.protocolSiteUrl = protocolSiteUrl;
        underTest.fullSiteUrl = fullSiteUrl;
        
        //when
        underTest.updateSiteUrl();

        //then
        expect( underTest.fullSiteUrl ).toEqual( expectedFullSiteUrl );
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
        underTest.protocolSiteUrl = 'protocolSiteUrl';
        spyOn( mockStringService, 'hashMd5' ).and.returnValue( 'password' );
        spyOn( underTest, 'getAgencyId' ).and.returnValue( 'agencyId' );
    }

    function setUpSignUpIndividual() {
        underTest.siteName = 'siteName';
        underTest.siteUrl = 'siteUrl';
        underTest.email = 'email';
        underTest.password = 'password';
        underTest.selectedCountryCode = 'ID';
        underTest.protocolSiteUrl = 'protocolSiteUrl';
        spyOn( mockStringService, 'hashMd5' ).and.returnValue( 'password' );
        spyOn( underTest, 'getAgencyId' ).and.returnValue( 'agencyId' );
    }
});


