import { inject, TestBed } from '@angular/core/testing';
import {
    AuthService,
    CampaignService,
    CountryDetail,
    CountryService,
    CryptoService,
    JwtService,
    LocalizationService,
    LocalStorageService,
    SignUpComponent,
    SignUpCorporation,
    SignUpIndividual,
    SiteService,
    StringService,
    TrackingDetails
} from '../../app';
import { ActivatedRoute, Router } from '@angular/router';
import { Assert } from '../assert';
import { Renderer2 } from '@angular/core';
import { Observable, of, throwError } from "rxjs";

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

    signIn( id: string, password: string ): Observable<any> {
        return null;
    }
};

class MockCountryService {
    getActiveCountries(): Observable<CountryDetail[]> {
        return null;
    }
};

class MockCampaignService {
    getEnabledLandingPageTrackingDetails( countryCode: string, trackingName: string ): Observable<TrackingDetails> {
        return null;
    }
}

class MockLocalizationService {
    init(){
    }
}

class MockLocalStorageService {
    setItem(name, value){
    }

    getStringItem( key: string ): string {
        return null;
    }
}

class MockJwtService {
    loadAuthInfo() {
    }
}

class MockRenderer2 {
    addClass(document: string, cssClass: string): boolean {
      return true;
    }
 }

class MockCryptoService {
    decryptAES256(encryptedMessage: string, key: string, iv: string): string {
        return null;
    }
}

class MockSiteService {
    isAccessibleUrl() {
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
    const mockLocalizationService = new MockLocalizationService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockJwtService = new MockJwtService();
    const mockRenderer2 = new MockRenderer2();
    const mockCryptoService = new MockCryptoService();
    const mockSiteService = new MockSiteService();

    const country1: CountryDetail = new CountryDetail( "SG", "Singapore", false );
    const country2: CountryDetail = new CountryDetail( "ID", "Indonesia", true );
    const country3: CountryDetail = new CountryDetail( "MY", "Malaysia", false );
    const activeCountries: CountryDetail[] = [country1, country2, country3];

    const trackingName: string = 'PUBLISHER_REGISTRATION';
    const referralId: number = 15;

    const corporateName: string = 'corporateName';
    const siteName: string = 'siteName';
    const siteUrl: string = 'siteUrl';
    const fullSiteUrl: string = 'fullSiteUrl';
    const email: string = 'email';
    const password: string = 'password';
    const hashedPassword: string = 'hashedPassword';
    const countryCode: string = 'VN';
    const siteUrlScheme: string = 'siteUrlScheme';
    const agencyId: string = 'agencyId';
    const utmSource: string = 'utm_source';
    const utmMedium = 'utm_medium';
    const utmContent = 'utm_content';
    const utmCampaign = 'utm_campaign';
    const utmTerm = 'utm_term';
    const token: string = 'token';
    const firstName = 'firstName';
    const lastName = 'lastName';
    const facebookUserName = 'facebookUserName';
    const referralUrl: string = "https://www.test.com/obs-test/";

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
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: JwtService, useValue: mockJwtService },
                { provide: Renderer2, useValue: mockRenderer2 },
                { provide: CryptoService, useValue: mockCryptoService},
                { provide: SiteService, useValue: mockSiteService }
            ]
        });
    });

    beforeEach( inject( [Router, ActivatedRoute, StringService, AuthService, CountryService, CampaignService, LocalStorageService,
            LocalizationService, JwtService, Renderer2, CryptoService, SiteService],
        ( router: Router, activatedRoute: ActivatedRoute, stringService: StringService,
          authService: AuthService, countryService: CountryService, campaignService: CampaignService, localStorageService: LocalStorageService,
          localizationService: LocalizationService, jwtService: JwtService, renderer2: Renderer2, cryptoService: CryptoService, siteService: SiteService ) => {
            underTest = new SignUpComponent( router, activatedRoute, stringService,
                authService, countryService, campaignService, localStorageService, localizationService, jwtService, renderer2, cryptoService, siteService );
        } ) );

    it( 'Method ngOnInit SHOULD execute getActiveCountries and set correct default country data WHEN getActiveCountries success ', () => {
        // given
        const activeCountriesObservable: Observable<CountryDetail[]> = of( activeCountries );
        underTest.isCountrySelectionEnabled = true;
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( activeCountriesObservable );
        spyOn( underTest, 'setReferralUrl' ).and.stub();
        spyOn( underTest, 'setCountryCodeByParameter' ).and.stub();
        spyOn( underTest, 'setLanguageByCountryCode' ).and.stub();
        spyOn( underTest, 'insertGoogleReCaptchaScript' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.countries ).toEqual( activeCountries );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( false );
        expect( underTest.setReferralUrl ).toHaveBeenCalled();
        expect( underTest.setCountryCodeByParameter ).toHaveBeenCalled();
        expect( underTest.setLanguageByCountryCode ).toHaveBeenCalled();
        expect( mockCountryService.getActiveCountries ).toHaveBeenCalled();
        expect( underTest.insertGoogleReCaptchaScript ).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD set correct variables WHEN getActiveCountries failed ', () => {
        // given
        const defaultCountry: string = 'defaultCountry';
        underTest.countryCodeByLocale = defaultCountry;
        underTest.isCountrySelectionEnabled = true;
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( throwError( () =>  new Error( 'error' ) ) );
        spyOn( underTest, 'setCountryCodeByParameter' ).and.stub();
        spyOn( underTest, 'setLanguageByCountryCode' ).and.stub();
        spyOn( underTest, 'insertGoogleReCaptchaScript' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.selectedCountryCode ).toEqual( defaultCountry );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
        expect( mockCountryService.getActiveCountries ).toHaveBeenCalled();
        expect( underTest.setCountryCodeByParameter ).not.toHaveBeenCalled();
        expect( underTest.setLanguageByCountryCode ).toHaveBeenCalled();
        expect( underTest.insertGoogleReCaptchaScript ).toHaveBeenCalled();
    });

    it( 'Method signUpCorporation SHOULD call sendCreateSignupCorporationAccountRequest method WHEN enabledForUrlAccessibleValidation is false', () => {
        // given
        spyOn( underTest, 'isUrlAccessibleValidationEnabled' ).and.returnValue( false );
        spyOn( underTest, 'sendCreateSignupCorporationAccountRequest' ).and.stub();

        // when
        underTest.signUpCorporation();

        // then
        expect( underTest.sendCreateSignupCorporationAccountRequest ).toHaveBeenCalled();
    } );

    it( 'Method signUpCorporation SHOULD call sendCreateSignupCorporationAccountRequest method WHEN enabledForUrlAccessibleValidation is true and isAccessibleUrl return true', () => {
        // given
        underTest.isFailedAccessUrl = false;
        spyOn( underTest, 'isUrlAccessibleValidationEnabled' ).and.returnValue( true );
        spyOn( underTest, 'getFullSiteUrl' ).and.returnValue( siteUrl );
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( of( true ) );
        spyOn( underTest, 'sendCreateSignupCorporationAccountRequest' ).and.stub();
        

        // when
        underTest.signUpCorporation();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( siteUrl );
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
        expect( underTest.sendCreateSignupCorporationAccountRequest ).toHaveBeenCalled();
    } );

    it( 'Method signUpCorporation SHOULD call sendCreateSignupCorporationAccountRequest method WHEN enabledForUrlAccessibleValidation is true and isAccessibleUrl return false and fetch return success response', () => {
        // given
        underTest.isFailedAccessUrl = false;
        const accessibleSiteUrl: string = 'https://www.google.com';
        const response = { status: 200 };
        spyOn( underTest, 'isUrlAccessibleValidationEnabled' ).and.returnValue( true );
        spyOn( underTest, 'getFullSiteUrl' ).and.returnValue( accessibleSiteUrl );
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( of( false ) );
        spyOn( underTest, 'sendCreateSignupCorporationAccountRequest' ).and.stub();
        spyOn( underTest, 'fetch' ).and.returnValue( of( response ) );

        // when
        underTest.signUpCorporation();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( accessibleSiteUrl );
        expect( underTest.fetch ).toHaveBeenCalledWith( accessibleSiteUrl );
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
        expect( underTest.sendCreateSignupCorporationAccountRequest ).toHaveBeenCalled();
    } );

    it( 'Method signUpCorporation SHOULD not call sendCreateSignupCorporationAccountRequest method WHEN enabledForUrlAccessibleValidation is true and isAccessibleUrl return false and fetch return error', () => {
        // given
        underTest.isFailedAccessUrl = false;
        const notAccessibleSiteUrl: string = 'https://www.wrong.test.jp.rk';
        spyOn( underTest, 'isUrlAccessibleValidationEnabled' ).and.returnValue( true );
        spyOn( underTest, 'getFullSiteUrl' ).and.returnValue( notAccessibleSiteUrl );
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( of( false ) );
        spyOn( underTest, 'sendCreateSignupCorporationAccountRequest' ).and.stub();
        spyOn( underTest, 'fetch' ).and.returnValue( throwError( () =>  '' ) );

        // when
        underTest.signUpCorporation();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( notAccessibleSiteUrl );
        expect( underTest.fetch ).toHaveBeenCalledWith( notAccessibleSiteUrl );
        expect( underTest.sendCreateSignupCorporationAccountRequest ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailedAccessUrl ).toBeTruthy();
    } );

    it( 'Method signUpIndividual SHOULD call sendCreateSignupIndividualAccountRequest method WHEN has not website or blog', () => {
        // given
        underTest.isFailedAccessUrl = false;
        spyOn( underTest, 'hasWebsiteOrBlog' ).and.returnValue( false );
        spyOn( underTest, 'sendCreateSignupIndividualAccountRequest' ).and.stub();

        // when
        underTest.signUpIndividual();

        // then
        expect( underTest.sendCreateSignupIndividualAccountRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    } );

    it( 'Method signUpIndividual SHOULD call sendCreateSignupIndividualAccountRequest method WHEN has website or blog and enabledForUrlAccessibleValidation is false', () => {
        // given
        spyOn( underTest, 'hasWebsiteOrBlog' ).and.returnValue( true );
        spyOn( underTest, 'isUrlAccessibleValidationEnabled' ).and.returnValue( false );
        spyOn( underTest, 'sendCreateSignupIndividualAccountRequest' ).and.stub();

        // when
        underTest.signUpIndividual();

        // then
        expect( underTest.sendCreateSignupIndividualAccountRequest ).toHaveBeenCalled();
    } );

    it( 'Method signUpIndividual SHOULD call sendCreateSignupIndividualAccountRequest method WHEN has website or blog and enabledForUrlAccessibleValidation is true and isAccessibleUrl return true', () => {
        // given
        underTest.isFailedAccessUrl = false;
        spyOn( underTest, 'hasWebsiteOrBlog' ).and.returnValue( true );
        spyOn( underTest, 'isUrlAccessibleValidationEnabled' ).and.returnValue( true );
        spyOn( underTest, 'getFullSiteUrl' ).and.returnValue( siteUrl );
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( of( true ) );
        spyOn( underTest, 'sendCreateSignupIndividualAccountRequest' ).and.stub();
        

        // when
        underTest.signUpIndividual();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( siteUrl );
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
        expect( underTest.sendCreateSignupIndividualAccountRequest ).toHaveBeenCalled();
    } );

    it( 'Method signUpIndividual SHOULD call sendCreateSignupIndividualAccountRequest method WHEN has website or blog and enabledForUrlAccessibleValidation is true and isAccessibleUrl return false and fetch return success response', () => {
        // given
        underTest.isFailedAccessUrl = false;
        const accessibleSiteUrl: string = 'https://www.google.com';
        const response = { status: 200 };
        spyOn( underTest, 'hasWebsiteOrBlog' ).and.returnValue( true );
        spyOn( underTest, 'isUrlAccessibleValidationEnabled' ).and.returnValue( true );
        spyOn( underTest, 'getFullSiteUrl' ).and.returnValue( accessibleSiteUrl );
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( of( false ) );
        spyOn( underTest, 'sendCreateSignupIndividualAccountRequest' ).and.stub();
        spyOn( underTest, 'fetch' ).and.returnValue( of( response ) );

        // when
        underTest.signUpIndividual();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( accessibleSiteUrl );
        expect( underTest.fetch ).toHaveBeenCalledWith( accessibleSiteUrl );
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
        expect( underTest.sendCreateSignupIndividualAccountRequest ).toHaveBeenCalled();
    } );

    it( 'Method signUpIndividual SHOULD not call sendCreateSignupIndividualAccountRequest method WHEN has website or blog and enabledForUrlAccessibleValidation is true and isAccessibleUrl return false and fetch return error', () => {
        // given
        underTest.isFailedAccessUrl = false;
        const notAccessibleSiteUrl: string = 'https://www.wrong.test.jp.rk';
        spyOn( underTest, 'hasWebsiteOrBlog' ).and.returnValue( true );
        spyOn( underTest, 'isUrlAccessibleValidationEnabled' ).and.returnValue( true );
        spyOn( underTest, 'getFullSiteUrl' ).and.returnValue( notAccessibleSiteUrl );
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( of( false ) );
        spyOn( underTest, 'sendCreateSignupIndividualAccountRequest' ).and.stub();
        spyOn( underTest, 'fetch' ).and.returnValue( throwError( () =>  '' ) );

        // when
        underTest.signUpIndividual();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( notAccessibleSiteUrl );
        expect( underTest.fetch ).toHaveBeenCalledWith( notAccessibleSiteUrl );
        expect( underTest.sendCreateSignupIndividualAccountRequest ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailedAccessUrl ).toBeTruthy();
    } );

    it( 'Method sendCreateSignupCorporationAccountRequest SHOULD execute signUp corporation and redirect correctly WHEN sign up successfully', () => {
        // given
        setUpSignUpCorporation();
        spyOn( mockAuthService, 'signUpCorporation' ).and.returnValue( of( true ) );
        spyOn( underTest, 'signIn' ).and.stub();
        spyOn( underTest, 'executeGrecaptcha' ).and.callFake(() => {
            return {
              then: callback => callback( 'token' )
            };
        });
        let account: SignUpCorporation = new SignUpCorporation();
        account.corporateName = corporateName;
        account.siteName = siteName;
        account.siteUrl = fullSiteUrl;
        account.email = email;
        account.password = hashedPassword;
        account.agencyId = agencyId;
        account.countryCode = countryCode;
        account.token = token;
        account.utmSource = utmSource;
        account.utmMedium = utmMedium;
        account.utmContent = utmContent;
        account.utmCampaign = utmCampaign;
        account.utmTerm = utmTerm;
        account.referralId = referralId;
        account.referralUrl = referralUrl;

        // when
        underTest.sendCreateSignupCorporationAccountRequest();

        // then
        expect( underTest.signIn ).toHaveBeenCalledWith( email, password );
        expect( underTest.isFailed ).toBe( false );
        expect( underTest.executeGrecaptcha ).toHaveBeenCalled();
        expect( mockAuthService.signUpCorporation ).toHaveBeenCalledWith( account );
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    });

    it( 'Method sendCreateSignupCorporationAccountRequest SHOULD not execute signUp corporation and should not redirect WHEN sign up fail', () => {
        // given
        setUpSignUpCorporation();
        spyOn( underTest, 'getFullSiteUrl' ).and.returnValue( fullSiteUrl );
        spyOn( mockAuthService, 'signUpCorporation' ).and.returnValue( throwError( () =>  new Error( 'error' ) ) );
        spyOn( underTest, 'signIn' ).and.stub();
        spyOn( underTest, 'executeGrecaptcha' ).and.callFake(() => {
            return {
              then: callback => callback( 'token' )
            };
        });
        let account: SignUpCorporation = new SignUpCorporation();
        account.corporateName = corporateName;
        account.siteName = siteName;
        account.siteUrl = fullSiteUrl;
        account.email = email;
        account.password = hashedPassword;
        account.agencyId = agencyId;
        account.countryCode = countryCode;
        account.token = token;
        account.utmSource = utmSource;
        account.utmMedium = utmMedium;
        account.utmContent = utmContent;
        account.utmCampaign = utmCampaign;
        account.utmTerm = utmTerm;
        account.referralId = referralId;
        account.referralUrl = referralUrl;

        // when
        underTest.sendCreateSignupCorporationAccountRequest();

        // then
        expect( underTest.signIn ).not.toHaveBeenCalledWith( email, password );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.executeGrecaptcha ).toHaveBeenCalled();
        expect( mockAuthService.signUpCorporation ).toHaveBeenCalledWith(account);
    });

    it( 'Method sendCreateSignupIndividualAccountRequest SHOULD execute signUp Individual and redirect correctly WHEN sign up successfully', () => {
        // given
        underTest.isFailedAccessUrl = false;
        spyOn( mockAuthService, 'signUpIndividual' ).and.returnValue( of( true ) );
        spyOn( underTest, 'signIn' ).and.stub();
        spyOn( underTest, 'executeGrecaptcha' ).and.callFake(() => {
            return {
              then: callback => callback( 'token' )  
            };
        });
        underTest.password = password;
        let account: SignUpCorporation = new SignUpCorporation();
        account.email = email;
        spyOn( underTest, 'createSignUpIndividual' ).and.returnValue( account );

        // when
        underTest.sendCreateSignupIndividualAccountRequest();

        // then
        expect( underTest.signIn ).toHaveBeenCalledWith( email, password );
        expect( underTest.isFailed ).toBe( false );
        expect( underTest.executeGrecaptcha ).toHaveBeenCalled();
        expect( mockAuthService.signUpIndividual ).toHaveBeenCalledWith( account );
    });

    it( 'Method sendCreateSignupIndividualAccountRequest SHOULD not execute signUp Individual and should not redirect WHEN sign up fail', () => {
        // given
        underTest.isFailedAccessUrl = false;
        spyOn( mockAuthService, 'signUpIndividual' ).and.returnValue( throwError( () =>  new Error( 'error' ) ) );
        spyOn( underTest, 'signIn' ).and.stub();
        spyOn( underTest, 'executeGrecaptcha' ).and.callFake(() => {
            return {
              then: callback => callback( 'token' )  
            };
        });
        underTest.password = password;
        let account: SignUpCorporation = new SignUpCorporation();
        account.email = email;
        spyOn( underTest, 'createSignUpIndividual' ).and.returnValue( account );

        // when
        underTest.sendCreateSignupIndividualAccountRequest();

        // then
        expect( underTest.signIn ).not.toHaveBeenCalledWith( email, password );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.executeGrecaptcha ).toHaveBeenCalled();
        expect( mockAuthService.signUpIndividual ).toHaveBeenCalledWith( account );
        expect( underTest.isLoading ).toBeFalsy();
    });

    it( 'Method setCountryCodeByParameter SHOULD set parameter country code in signup page radio button and track publisher registration campaign and set isShowAllCoutries false WHEN country parameter included in url and in active countries', () => {
        // given
        const countryCodeParameter = 'SG';
        underTest.countries = activeCountries;
        mockActivatedRoute.queryParams = of( { country: countryCodeParameter });
        spyOn( underTest, 'trackPublisherRegistrationCampaignLandingPage' ).and.stub();

        // when
        underTest.setCountryCodeByParameter();

        // then
        expect( underTest.selectedCountryCode ).toEqual( countryCodeParameter );
        expect( underTest.trackPublisherRegistrationCampaignLandingPage ).toHaveBeenCalled();
        expect( underTest.isCountryParameterCorrect ).toBeTruthy();
        expect( underTest.isShowAllCountries ).toBeFalsy();
    } );

    it( 'Method setCountryCodeByParameter SHOULD set default selected country and track publisher registration campaign and set isShowAllCoutries true WHEN country parameter is included in url but not in active countries', () => {
        // given
        const defaultCountry: string = 'defaultCountry';
        underTest.countryCodeByLocale = defaultCountry;
        const countryCodeParameter = 'UK';
        underTest.countries = activeCountries;
        mockActivatedRoute.queryParams = of( { country: countryCodeParameter } );
        spyOn( underTest, 'trackPublisherRegistrationCampaignLandingPage' ).and.stub();

        // when
        underTest.setCountryCodeByParameter();

        // then
        expect( underTest.selectedCountryCode ).toEqual( defaultCountry );
        expect( underTest.trackPublisherRegistrationCampaignLandingPage ).toHaveBeenCalled();
        expect( underTest.isCountryParameterCorrect ).toBeFalsy();
        expect( underTest.isShowAllCountries ).toBeTruthy();
    } );

   it( 'Method setCountryCodeByParameter SHOULD set default selected country and track publisher registration campaign WHEN country parameter is not included in url', () => {
        // given
        const defaultCountry: string = 'defaultCountry';
        underTest.countryCodeByLocale = defaultCountry;
        mockActivatedRoute.queryParams = of( {} );
        spyOn( underTest, 'trackPublisherRegistrationCampaignLandingPage' ).and.stub();

        // when
        underTest.setCountryCodeByParameter();

        // then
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
        spyOn( mockCampaignService, 'getEnabledLandingPageTrackingDetails' ).and.returnValue( of( trackingDetails ) );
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
        spyOn( mockCampaignService, 'getEnabledLandingPageTrackingDetails' ).and.returnValue( throwError( () =>  new Error( 'error' ) ) );
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaignLandingPage();

        // then
        expect( mockCampaignService.getEnabledLandingPageTrackingDetails ).toHaveBeenCalledWith( underTest.selectedCountryCode, trackingName );
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    } );

    it( 'Method setSiteUrlScheme SHOULD set correct values to siteUrlScheme and fullSiteUrl WHEN called', () => {
        // given
        const selectedSiteUrlScheme: string = 'http://';
        const siteUrlScheme: string = 'https://';
        const siteUrl: string = 'example.com';
        const fullSiteUrl = siteUrlScheme + siteUrl;
        underTest.siteUrlScheme = siteUrlScheme;
        underTest.siteUrl = siteUrl;
        underTest.fullSiteUrl = fullSiteUrl;
        const expectedFullSiteUrl: string = 'http://example.com';
        const expectedSiteUrlScheme = selectedSiteUrlScheme;

        // when
        underTest.setSiteUrlScheme( selectedSiteUrlScheme );

        // then
        expect( underTest.fullSiteUrl ).toEqual( expectedFullSiteUrl );
        expect( underTest.siteUrlScheme ).toEqual( expectedSiteUrlScheme );
    });

    it( 'Method updateSiteUrl SHOULD set correct values to siteUrl, siteUrlScheme, and fullSiteUrl WHEN site scheme is http', () => {
        // given
        const siteUrlScheme: string = 'https://';
        const siteUrl: string = 'example.com.vn';
        const fullSiteUrl: string = siteUrlScheme + siteUrl;
        const inputedSiteUrl = 'http://example.com';
        underTest.siteUrlScheme = siteUrlScheme;
        underTest.siteUrl = inputedSiteUrl;
        underTest.fullSiteUrl = fullSiteUrl;
        const expectedSiteUrlScheme = 'http://';
        const expectedSiteUrl = 'example.com';
        const expectedFullSiteUrl = expectedSiteUrlScheme + expectedSiteUrl;

        // when
        underTest.updateSiteUrl();

        // then
        expect( underTest.siteUrlScheme ).toEqual( expectedSiteUrlScheme );
        expect( underTest.siteUrl ).toEqual( expectedSiteUrl );
        expect( underTest.fullSiteUrl ).toEqual( expectedFullSiteUrl );
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    });

    it( 'Method updateSiteUrl SHOULD set correct values to siteUrl, siteUrlScheme, and fullSiteUrl WHEN site scheme is https', () => {
        // given
        const siteUrlScheme: string = 'http://';
        const siteUrl: string = 'example.com.vn';
        const fullSiteUrl: string = siteUrlScheme + siteUrl;
        const inputedSiteUrl = 'https://example.com';
        underTest.siteUrlScheme = siteUrlScheme;
        underTest.siteUrl = inputedSiteUrl;
        underTest.fullSiteUrl = fullSiteUrl;
        const expectedSiteUrlScheme = 'https://';
        const expectedSiteUrl = 'example.com';
        const expectedFullSiteUrl = expectedSiteUrlScheme + expectedSiteUrl;

        // when
        underTest.updateSiteUrl();

        // then
        expect( underTest.siteUrlScheme ).toEqual( expectedSiteUrlScheme );
        expect( underTest.siteUrl ).toEqual( expectedSiteUrl );
        expect( underTest.fullSiteUrl ).toEqual( expectedFullSiteUrl );
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    });

    it( 'Method updateSiteUrl SHOULD set correct values to siteUrl, siteUrlScheme, and fullSiteUrl WHEN protocol has case sensitive', () => {
        // given
        underTest.siteUrlScheme = 'http://';
        underTest.siteUrl = 'hTTps://test.com/AAAAA';
        underTest.fullSiteUrl = 'hTTps://test.com/AAAAA';
        const expectedSiteUrlScheme = 'https://';
        const expectedSiteUrl = 'test.com/AAAAA';
        const expectedFullSiteUrl = 'https://test.com/AAAAA';

        // when
        underTest.updateSiteUrl();

        // then
        expect( underTest.siteUrlScheme ).toEqual( expectedSiteUrlScheme );
        expect( underTest.siteUrl ).toEqual( expectedSiteUrl );
        expect( underTest.fullSiteUrl ).toEqual( expectedFullSiteUrl );
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    } );

    it( 'Method updateSiteName SHOULD not set site name WHEN site name is not empty and full site url is valid', () => {
        // given
        const siteName = 'test site name';
        underTest.siteName = siteName;
        underTest.isFullSiteUrlValid = true;
        underTest.fullSiteUrl = 'http://www.test.com/test/01?test';

        // when
        underTest.updateSiteName();

        // then
        Assert.assertSame( siteName, underTest.siteName );
    });

    it( 'Method updateSiteName SHOULD not set site name WHEN site name is empty and full site url is invalid', () => {
        // given
        const siteName = '';
        underTest.siteName = siteName;
        underTest.isFullSiteUrlValid = false;
        underTest.fullSiteUrl = 'http://testurl';

        // when
        underTest.updateSiteName();

        // then
        Assert.assertSame( siteName, underTest.siteName );
    });

    it( 'Method updateSiteName SHOULD set correct value to site name and last WHEN site name is empty and full site url is valid and contains www', () => {
        // given
        underTest.siteName = '';
        underTest.isFullSiteUrlValid = true;
        underTest.fullSiteUrl = 'http://www.test.com/pass1/pass2';
        const expected = 'Test Pass1 Pass2';

        // when
        underTest.updateSiteName();

        // then
        expect( underTest.siteName ).toEqual( expected );
    });

    it( 'Method updateSiteName SHOULD set correct value to site name WHEN site name is empty and full site url is valid and contains port number', () => {
        // given
        underTest.siteName = '';
        underTest.isFullSiteUrlValid = true;
        underTest.fullSiteUrl = 'http://test-2.test-3.ne.jp:8080/pass1/pass2?param1=value1&param2=value2';
        const expected = 'Test-2 Test-3 Ne Pass1 Pass2';

        // when
        underTest.updateSiteName();

        // then
        expect( underTest.siteName ).toEqual( expected );
    });

    it('Method setLanguageByCountryCode SHOULD not call setItem and Init WHEN country parameter does not exist', ()=>{
        // given
        spyOn(underTest, 'getParameter').and.stub();
        spyOn(mockLocalizationService, 'init').and.stub();
        spyOn(mockLocalStorageService, 'setItem').and.stub();

        // when
        underTest.setLanguageByCountryCode();

        // then
        expect(mockLocalStorageService.setItem).not.toHaveBeenCalled();
        expect(mockLocalizationService.init).not.toHaveBeenCalled();
    });

    it('Method setLanguageByCountryCode SHOULD not call setItem and Init WHEN country parameter is empty', ()=>{
        // given
        spyOn(underTest, 'getParameter').and.returnValue("");
        spyOn(mockLocalizationService, 'init').and.stub();
        spyOn(mockLocalStorageService, 'setItem').and.stub();

        // when
        underTest.setLanguageByCountryCode();

        // then
        expect(mockLocalStorageService.setItem).not.toHaveBeenCalled();
        expect(mockLocalizationService.init).not.toHaveBeenCalled();
    });

    it('Method setLanguageByCountryCode SHOULD not call setItem and Init WHEN country parameter is not in list countries', ()=>{
        // given
        spyOn(underTest, 'getParameter').and.returnValue("usa");
        spyOn(mockLocalizationService, 'init').and.stub();
        spyOn(mockLocalStorageService, 'setItem').and.stub();

        // when
        underTest.setLanguageByCountryCode();

        // then
        expect(mockLocalStorageService.setItem).not.toHaveBeenCalled();
        expect(mockLocalizationService.init).not.toHaveBeenCalled();
    });

    it('Method setLanguageByCountryCode SHOULD call setItem and Init WHEN country parameter is a country code in list countries', ()=>{
        // given
        spyOn(underTest, 'getParameter').and.returnValue("vn");
        spyOn(mockLocalizationService, 'init').and.stub();
        spyOn(mockLocalStorageService, 'setItem').and.stub();

        // when
        underTest.setLanguageByCountryCode();

        // then
        expect(mockLocalStorageService.setItem).toHaveBeenCalled();
        expect(mockLocalizationService.init).toHaveBeenCalled();
    });

    it( 'Method signIn SHOULD sign-in correctly WHEN called', () => {
        // given
        const accountName = 'accountName';
        const password = 'password';
        spyOn( mockAuthService, 'signIn' ).and.returnValue( of( "" ) );
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();

        // when
        underTest.signIn( accountName, password );

        // then
        expect( mockJwtService.loadAuthInfo ).toHaveBeenCalled();
        expect( underTest.saveSingleSignOn ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard'] );
    });

    it( 'Method getCountries SHOULD return all active countries WHEN isShowAllCountries is true', () => {
        // given
        underTest.isShowAllCountries = true;
        underTest.countries = activeCountries;
        
        // when
        const expectedCountries: CountryDetail[] = underTest.getCountries();

        // then
        Assert.assertSame(expectedCountries, activeCountries)
    } );

    it( 'Method getCountries SHOULD return correct active countries WHEN isShowAllCountries is false', () => {
        // given
        underTest.isShowAllCountries = false;
        underTest.countries = activeCountries;
        underTest.selectedCountryCode = 'SG';

        // when
        const expectedCountries: CountryDetail[] = underTest.getCountries();

        // then
        expect( expectedCountries.length ).toEqual( 1 );
        expect( expectedCountries[0].code ).toEqual( 'SG' );
        expect( expectedCountries[0].name ).toEqual( 'Singapore' );
        expect( expectedCountries[0].enabledForUrlAccessibleValidation ).toBeFalsy();
    } );

    it( 'Method getReferralId SHOULD return correct value WHEN decrypted value is number', () => {
        // given
        spyOn( mockCryptoService, 'decryptAES256' ).and.returnValue( "15" );
        spyOn( underTest, 'getParameter' ).and.stub();

        // when
        const actual = underTest.getReferralId();

        // then
        expect( actual ).toBe( 15 );
    } );

    it( 'Method getReferralId SHOULD return null WHEN decrypted value is character', () => {
        // given
        spyOn( mockCryptoService, 'decryptAES256' ).and.returnValue( "test" );
        spyOn( underTest, 'getParameter' ).and.stub();

        // when
        const actual = underTest.getReferralId();

        // then
        expect( actual ).toBeNull();
    } );

    it( 'Method getReferralId SHOULD return null WHEN decrypted value is empty', () => {
        // given
        spyOn( mockCryptoService, 'decryptAES256' ).and.returnValue( "" );
        spyOn( underTest, 'getParameter' ).and.stub();

        // when
        const actual = underTest.getReferralId();

        // then
        expect( actual ).toBeNull();
    } );

    it( 'Method createSignUpIndividual SHOULD return correct data WHEN select to have a site', () => {
        // given
        setUpSignUpIndividual();
        underTest.selectedSite = '1';

        // when
        const actual = underTest.createSignUpIndividual( token );

        // then
        assertSignUpIndividual( actual );
        expect( actual.firstName ).toBe( '' );
        expect( actual.lastName ).toBe( '' );
        expect( actual.siteUrl ).toBe( 'siteUrlSchemesiteUrl' );
        expect( actual.siteName ).toBe( siteName );
    } );

    it( 'Method createSignUpIndividual SHOULD return correct data WHEN select not having a site', () => {
        // given
        setUpSignUpIndividual();
        setUpFacebookUrlAndPublisherName();

        // when
        const actual = underTest.createSignUpIndividual( token );

        // then
        assertSignUpIndividual( actual );
        expect( actual.firstName ).toBe( firstName );
        expect( actual.lastName ).toBe( lastName );
        expect( actual.siteUrl ).toBe( 'https://facebook.com/facebookUserName' );
        expect( actual.siteName ).toBe( 'firstName lastName' );
    } );

    it( 'Method onKeyUpFacebookProfile SHOULD set test and slash to facebookUserName WHEN url containing http://www.facebook.com is pasted or inputed into facebookUserName', () => {
        // given
        underTest.facebookUserName = 'http://www.facebook.com/test/';
        const expected = 'test/';

        // when
        underTest.onKeyUpFacebookProfile();

        // then
        expect( underTest.facebookUserName ).toBe( expected );
    } );

    it( 'Method onKeyUpFacebookProfile SHOULD set test and slash to facebookUserName WHEN url containing https://www.facebook.com is pasted or inputed into facebookUserName', () => {
        // given
        underTest.facebookUserName = 'https://www.facebook.com/test/';
        const expected = 'test/';

        // when
        underTest.onKeyUpFacebookProfile();

        // then
        expect( underTest.facebookUserName ).toBe( expected );
    } );

    it( 'Method onKeyUpFacebookProfile SHOULD set test and slash to facebookUserName WHEN url containing facebook.com is pasted or inputed into facebookUserName', () => {
        // given
        underTest.facebookUserName = 'facebook.com/test/';
        const expected = 'test/';

        // when
        underTest.onKeyUpFacebookProfile();

        // then
        expect( underTest.facebookUserName ).toBe( expected );
    } );

    it( 'Method onKeyUpFacebookProfile SHOULD set test and slash to facebookUserName WHEN url containing www.facebook.com is pasted or inputed into facebookUserName', () => {
        // given
        underTest.facebookUserName = 'www.facebook.com/test/';
        const expected = 'test/';

        // when
        underTest.onKeyUpFacebookProfile();

        // then
        expect( underTest.facebookUserName ).toBe( expected );
    } );

    it( 'Method onKeyUpFacebookProfile SHOULD set test and slash to facebookUserName WHEN url containing https://facebook.com is pasted or inputed into facebookUserName', () => {
        // given
        underTest.facebookUserName = 'https://facebook.com/test/';
        const expected = 'test/';

        // when
        underTest.onKeyUpFacebookProfile();

        // then
        expect( underTest.facebookUserName ).toBe( expected );
    } );

    it( 'Method onKeyUpFacebookProfile SHOULD set test and slash to facebookUserName WHEN url containing http://facebook.com is pasted or inputed into facebookUserName', () => {
        // given
        underTest.facebookUserName = 'http://facebook.com/test/';
        const expected = 'test/';

        // when
        underTest.onKeyUpFacebookProfile();

        // then
        expect( underTest.facebookUserName ).toBe( expected );
    } );

    it( 'Method onKeyUpFacebookProfile SHOULD set Test and slash to facebookUserName WHEN url containing HTTP://FaceBook.com is pasted or inputed into facebookUserName', () => {
        // given
        underTest.facebookUserName = 'HTTP://FaceBook.com/Test/';
        const expected = 'Test/';

        // when
        underTest.onKeyUpFacebookProfile();

        // then
        expect( underTest.facebookUserName ).toBe( expected );
    } );

    it( 'Method isInvalidSignUpIndividual SHOULD return true WHEN it has website or blog and siteNameError is true', () => {
        // given
        const siteNameError = true;
        const siteUrlError = false;
        const fullSiteUrlError = false;
        const facebookUserNameError = false;
        const firstNameError = false;
        const lastNameError = false;
        const emailError = false;
        const passwordError = false;
        underTest.isAgreed = true;
        underTest.isFailedAccessUrl = false;
        spyOn( underTest, 'hasWebsiteOrBlog').and.returnValue(true);

        // when
        const actual = underTest.isInvalidSignUpIndividual( siteNameError, siteUrlError, fullSiteUrlError, facebookUserNameError, firstNameError, lastNameError, emailError, passwordError );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method isInvalidSignUpIndividual SHOULD return true WHEN it has website or blog and siteUrlError is true', () => {
        // given
        const siteNameError = false;
        const siteUrlError = true;
        const fullSiteUrlError = false;
        const facebookUserNameError = false;
        const firstNameError = false;
        const lastNameError = false;
        const emailError = false;
        const passwordError = false;
        underTest.isAgreed = true;
        underTest.isFailedAccessUrl = false;
        spyOn( underTest, 'hasWebsiteOrBlog').and.returnValue(true);

        // when
        const actual = underTest.isInvalidSignUpIndividual( siteNameError, siteUrlError, fullSiteUrlError, facebookUserNameError, firstNameError, lastNameError, emailError, passwordError );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method isInvalidSignUpIndividual SHOULD return true WHEN it has website or blog and fullSiteUrlError is true', () => {
        // given
        const siteNameError = false;
        const siteUrlError = false;
        const fullSiteUrlError = true;
        const facebookUserNameError = false;
        const firstNameError = false;
        const lastNameError = false;
        const emailError = false;
        const passwordError = false;
        underTest.isAgreed = true;
        underTest.isFailedAccessUrl = false;
        spyOn( underTest, 'hasWebsiteOrBlog').and.returnValue(true);

        // when
        const actual = underTest.isInvalidSignUpIndividual( siteNameError, siteUrlError, fullSiteUrlError, facebookUserNameError, firstNameError, lastNameError, emailError, passwordError );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method isInvalidSignUpIndividual SHOULD return false WHEN it has not website or blog and facebookUserNameError, firstNameError, lastNameError is false', () => {
        // given
        const siteNameError = true;
        const siteUrlError = true;
        const fullSiteUrlError = true;
        const facebookUserNameError = false;
        const firstNameError = false;
        const lastNameError = false;
        const emailError = false;
        const passwordError = false;
        underTest.isAgreed = true;
        underTest.isFailedAccessUrl = false;
        spyOn( underTest, 'hasWebsiteOrBlog').and.returnValue(false);

        // when
        const actual = underTest.isInvalidSignUpIndividual( siteNameError, siteUrlError, fullSiteUrlError, facebookUserNameError, firstNameError, lastNameError, emailError, passwordError );

        // then
        expect( actual ).toBeFalsy();
    } );

    it( 'Method isInvalidSignUpIndividual SHOULD return true WHEN it has not website or blog and facebookUserNameError is true', () => {
        // given
        const siteNameError = false;
        const siteUrlError = false;
        const fullSiteUrlError = false;
        const facebookUserNameError = true;
        const firstNameError = false;
        const lastNameError = false;
        const emailError = false;
        const passwordError = false;
        underTest.isAgreed = true;
        underTest.isFailedAccessUrl = false;
        spyOn( underTest, 'hasWebsiteOrBlog').and.returnValue(false);

        // when
        const actual = underTest.isInvalidSignUpIndividual( siteNameError, siteUrlError, fullSiteUrlError, facebookUserNameError, firstNameError, lastNameError, emailError, passwordError );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method isInvalidSignUpIndividual SHOULD return true WHEN it has not website or blog and firstNameError is true', () => {
        // given
        const siteNameError = false;
        const siteUrlError = false;
        const fullSiteUrlError = false;
        const facebookUserNameError = false;
        const firstNameError = true;
        const lastNameError = false;
        const emailError = false;
        const passwordError = false;
        underTest.isAgreed = true;
        underTest.isFailedAccessUrl = false;
        spyOn( underTest, 'hasWebsiteOrBlog').and.returnValue(false);

        // when
        const actual = underTest.isInvalidSignUpIndividual( siteNameError, siteUrlError, fullSiteUrlError, facebookUserNameError, firstNameError, lastNameError, emailError, passwordError );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method isInvalidSignUpIndividual SHOULD return true WHEN it has not website or blog and lastNameError is true', () => {
        // given
        const siteNameError = false;
        const siteUrlError = false;
        const fullSiteUrlError = false;
        const facebookUserNameError = false;
        const firstNameError = false;
        const lastNameError = true;
        const emailError = false;
        const passwordError = false;
        underTest.isAgreed = true;
        underTest.isFailedAccessUrl = false;
        spyOn( underTest, 'hasWebsiteOrBlog').and.returnValue(false);

        // when
        const actual = underTest.isInvalidSignUpIndividual( siteNameError, siteUrlError, fullSiteUrlError, facebookUserNameError, firstNameError, lastNameError, emailError, passwordError );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method isInvalidSignUpIndividual SHOULD return false WHEN it has website or blog and siteNameError, siteUrlError, fullSiteUrlError and isFailedAccessUrl is false', () => {
        // given
        const siteNameError = false;
        const siteUrlError = false;
        const fullSiteUrlError = false;
        const facebookUserNameError = true;
        const firstNameError = true;
        const lastNameError = true;
        const emailError = false;
        const passwordError = false;
        underTest.isAgreed = true;
        underTest.isFailedAccessUrl = false;
        spyOn( underTest, 'hasWebsiteOrBlog').and.returnValue(true);

        // when
        const actual = underTest.isInvalidSignUpIndividual( siteNameError, siteUrlError, fullSiteUrlError, facebookUserNameError, firstNameError, lastNameError, emailError, passwordError );

        // then
        expect( actual ).toBeFalsy();
    } );

    it( 'Method isInvalidSignUpIndividual SHOULD return true WHEN emailError is true', () => {
        // given
        const siteNameError = false;
        const siteUrlError = false;
        const fullSiteUrlError = false;
        const facebookUserNameError = false;
        const firstNameError = false;
        const lastNameError = false;
        const emailError = true;
        const passwordError = false;
        underTest.isAgreed = true;
        underTest.isFailedAccessUrl = false;

        // when
        const actual = underTest.isInvalidSignUpIndividual( siteNameError, siteUrlError, fullSiteUrlError, facebookUserNameError, firstNameError, lastNameError, emailError, passwordError );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method isInvalidSignUpIndividual SHOULD return true WHEN passwordError is true', () => {
        // given
        const siteNameError = false;
        const siteUrlError = false;
        const fullSiteUrlError = false;
        const facebookUserNameError = false;
        const firstNameError = false;
        const lastNameError = false;
        const emailError = false;
        const passwordError = true;
        underTest.isAgreed = true;
        underTest.isFailedAccessUrl = false;

        // when
        const actual = underTest.isInvalidSignUpIndividual( siteNameError, siteUrlError, fullSiteUrlError, facebookUserNameError, firstNameError, lastNameError, emailError, passwordError );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method isInvalidSignUpIndividual SHOULD return true WHEN isAgreed is false', () => {
        // given
        const siteNameError = false;
        const siteUrlError = false;
        const fullSiteUrlError = false;
        const facebookUserNameError = false;
        const firstNameError = false;
        const lastNameError = false;
        const emailError = false;
        const passwordError = false;
        underTest.isAgreed = false;
        underTest.isFailedAccessUrl = false;

        // when
        const actual = underTest.isInvalidSignUpIndividual( siteNameError, siteUrlError, fullSiteUrlError, facebookUserNameError, firstNameError, lastNameError, emailError, passwordError );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method isInvalidSignUpIndividual SHOULD return true WHEN it has website or blog and isFailedAccessUrl is true', () => {
        // given
        const siteNameError = false;
        const siteUrlError = false;
        const fullSiteUrlError = false;
        const facebookUserNameError = false;
        const firstNameError = false;
        const lastNameError = false;
        const emailError = false;
        const passwordError = false;
        underTest.isAgreed = true;
        underTest.isFailedAccessUrl = true;
        spyOn( underTest, 'hasWebsiteOrBlog').and.returnValue(true);

        // when
        const actual = underTest.isInvalidSignUpIndividual( siteNameError, siteUrlError, fullSiteUrlError, facebookUserNameError, firstNameError, lastNameError, emailError, passwordError );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method hasWebsiteOrBlog SHOULD return true WHEN selectedSite is one', () => {
        // given
        underTest.selectedSite = '1';

        // when
        const actual = underTest.hasWebsiteOrBlog( );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method hasWebsiteOrBlog SHOULD return false WHEN selectedSite is zero', () => {
        // given
        underTest.selectedSite = '0';

        // when
        const actual = underTest.hasWebsiteOrBlog( );

        // then
        expect( actual ).toBeFalsy();
    } );

    it( 'Method keyupEmail SHOULD set false WHEN length is zero', () => {
        // given
        underTest.email = '';

        // when
        underTest.keyupEmail( );

        // then
        expect( underTest.invalidEmailForPlusCharacter ).toBeFalsy();
    } );

    it( 'Method keyupEmail SHOULD set false WHEN email have not plus character', () => {
        // given
        underTest.email = 'test';

        // when
        underTest.keyupEmail( );

        // then
        expect( underTest.invalidEmailForPlusCharacter ).toBeFalsy();
    } );

    it( 'Method keyupEmail SHOULD set true WHEN email have plus character', () => {
        // given
        underTest.email = 'tes+t';

        // when
        underTest.keyupEmail( );

        // then
        expect( underTest.invalidEmailForPlusCharacter ).toBeTruthy();
    } );

    it( 'Method isUrlAccessibleValidationEnabled SHOULD return true WHEN selected country is enabled for the url accessible validation', () => {
        // given
        underTest.countries = activeCountries;
        underTest.selectedCountryCode = 'ID';

        // when
        const actual = underTest.isUrlAccessibleValidationEnabled( );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method isUrlAccessibleValidationEnabled SHOULD return false WHEN selected country is not enabled for the url accessible validation', () => {
        // given
        underTest.countries = activeCountries;
        underTest.selectedCountryCode = 'MY';

        // when
        const actual = underTest.isUrlAccessibleValidationEnabled( );

        // then
        expect( actual ).toBeFalsy();
    } );

    it( 'Method isUrlAccessibleValidationEnabled SHOULD return true WHEN selected country is url accessible validation enabled', () => {
        // given
        underTest.countries = activeCountries;
        underTest.selectedCountryCode = 'ID';

        // when
        const actual = underTest.isUrlAccessibleValidationEnabled( );

        // then
        expect( actual ).toBeTruthy();
    } );

    it('Method initializeSignUpPopup SHOULD initialize popup configuration with correct translation keys', () => {
        // when
        underTest.initializeSignUpPopup();

        // then
        expect(underTest.signUpPopupConfiguration.title).toBe('Registration no longer available');
        expect(underTest.signUpPopupConfiguration.message).toBe('Registration restriction message');
        expect(underTest.signUpPopupConfiguration.actionConfirmationButtonName).toBe('Register for Indonesia');
        expect(underTest.signUpPopupConfiguration.actionCancellationButtonName).toBe('Close');
        expect(underTest.signUpPopupConfiguration.isActionConfirmationButtonLeft).toBe(false);
    });

    it('Method onSignUpPopupConfirmed SHOULD open Indonesia registration in current tab WHEN isConfirmed is true', () => {
        // given
        const expectedUrl = 'https://accesstrade.co.id/publisher/register';
        spyOn(window, 'open').and.stub();
        underTest.isSignUpPopupVisible = true;

        // when
        underTest.onSignUpPopupConfirmed(true);

        // then
        expect(underTest.isSignUpPopupVisible).toBe(false);
        expect(window.open).toHaveBeenCalledWith(expectedUrl, '_self');
        expect(mockRouter.navigate).not.toHaveBeenCalled();
    });

    it('Method onSignUpPopupConfirmed SHOULD redirect to sign-in page WHEN isConfirmed is false', () => {
        // given
        spyOn(window, 'open').and.stub();
        underTest.isSignUpPopupVisible = true;

        // when
        underTest.onSignUpPopupConfirmed(false);

        // then
        expect(underTest.isSignUpPopupVisible).toBe(false);
        expect(window.open).not.toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/sign-in']);
    });

    function setUpSignUpCorporation() {
        underTest.corporateName = corporateName;
        underTest.siteName = siteName;
        underTest.fullSiteUrl = fullSiteUrl;
        underTest.email = email;
        underTest.password = password;
        underTest.selectedCountryCode = countryCode;
        underTest.siteUrlScheme = siteUrlScheme;
        setUpSignUpPublisher();
    }

    function setUpSignUpIndividual() {
        underTest.email = email;
        underTest.password = password;
        underTest.selectedCountryCode = countryCode;
        underTest.siteName = siteName;
        underTest.siteUrlScheme = siteUrlScheme;
        underTest.siteUrl = siteUrl;
        setUpSignUpPublisher();
    }

    function setUpSignUpPublisher() {
        spyOn( mockStringService, 'hashMd5' ).and.returnValue( hashedPassword );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( referralUrl );
        spyOn( underTest, 'getAgencyId' ).and.returnValue( agencyId );
        let utmParameters = new Map<string, string>();
        utmParameters.set(utmSource, utmSource);
        utmParameters.set(utmMedium, utmMedium);
        utmParameters.set(utmContent, utmContent);
        utmParameters.set(utmCampaign, utmCampaign);
        utmParameters.set(utmTerm, utmTerm);
        spyOn( underTest, 'getUtmParameters' ).and.returnValue( utmParameters );
        spyOn( underTest, 'getReferralId' ).and.returnValue( referralId );
    }

    function setUpFacebookUrlAndPublisherName() {
        underTest.selectedSite = '0';
        underTest.facebookUserName = facebookUserName;
        underTest.firstName = firstName;
        underTest.lastName = lastName;
    }

    function assertSignUpIndividual( actual: SignUpIndividual ) {
        expect( actual.email ).toBe( email );
        expect( actual.password ).toBe( hashedPassword );
        expect( actual.agencyId ).toBe( agencyId );
        expect( actual.countryCode ).toBe( countryCode );
        expect( actual.token ).toBe( token );
        expect( actual.utmSource ).toBe( utmSource );
        expect( actual.referralId ).toBe( referralId );
        expect( actual.referralUrl ).toBe( referralUrl );
    }
});
